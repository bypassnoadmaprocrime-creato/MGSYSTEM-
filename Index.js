const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName('painel')
    .setDescription('Configurar salas da organização'),

  new SlashCommandBuilder()
    .setName('fila')
    .setDescription('Criar uma fila de jogadores')
].map(command => command.toJSON());

client.once('ready', async () => {
  console.log(`MGSYSTEM online: ${client.user.tag}`);

  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

  try {
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands }
    );
    console.log('Comandos registrados!');
  } catch (error) {
    console.error(error);
  }
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'painel') {
    await interaction.reply('🐺 Painel MGSYSTEM: em breve!');
  }

  if (interaction.commandName === 'fila') {
    await interaction.reply('⚔️ Fila MGSYSTEM criada!');
  }
});

client.login(process.env.DISCORD_TOKEN);
