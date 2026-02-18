/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['91xxxxxxxxxxx','917023951514'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Knight Bot Mini', 'Professor'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Knight Bot Mini',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VUXZOiOBT9L3nVGgVBlKquGkAEbD9A/N6ahwABogiYBBCm/O9b2N3T87A72/sWLqlzzz3nnvwEaYYpekU1kH+CnOASMtQeWZ0jIAO1CENEQBcEkEEgg1orqCKgTb3Z7TbMzSq4MJvhmOxG5rW8VeW6nipJseds4/gCHl2QF16C/T8AFjeD4KnqjPmDNdyK+v1QXPaqg042fB16hottdxY01shwqxfwaBEhJjiN9DxGV0Rg8opqG2LyNforRTfn8zrdn1Tc7MdG0FtfeH3JDFSfBsOUjrcm0pvEP6SXr9HvXIvGVJrb7r51Y9eabuJOdVYTa+5f9gdXxWpl3LWxivjpO32KoxQFVoBShln9Zd07it87nxAxvFzs8R6BElfY7tILSNW/HULPndWNNXNX+kH/GnG3DCe0t6oOGTyapbDqSMYidNfbTlzvmqPJoqlYDwSUjpr+78Rt8rErl/+juzs7e6o+OBJlWR7vZNi7cfP4cDeqjhhvnbkTOsjf7y9StFe+Rn9O9QZu3CifZvlJOE/DfLorDiKN0RZ6gp+siW9RpF8MR/ikD1lB/sRSnxo9x+3M6qUu9T1r5FTj03I7sat+IOZpZ1pdJrw66Ss+K9N8r1b1jLrrspr0JkxPLmpzH0hbUU07s8iGNq61tTpDcfTynOiCaisAMvfoAoIiTBmBDGfpsyaJXQCD0kU+QewpL2gqJx670jwK3fl9v17vZudUb/quaZv29XU7X3q30xo75VlVXkAX5CTzEaUoMDFlGakXiFIYIQrkv350QYru7M24tt2A64IQE8q2aZEnGQw+XP34CX0/K1Lm1qmvtQdEgNz/LCPGcBrRVscihcSPcYm0GDIK5BAmFP2aEBEUAJmRAv1KrZYFrfDiYniaCpIBuuD6NAQHQAa8KHCcNOJ4YTCU+e/0W9Wiwjz/liIGuiB53hqMOU4YiYLAC5Ioyvz3tvz4Ra9FCxCDOKFABppVZ4VQGbqNjtyoMgxFjxQtUsDnOB978aa7NPIEYbOD/V0hHO8l9PWRpY8HhhPsrrZA5/qUFGWSBqVTvfwDCJABoki596EVrM8HYfCq4K0Q49dh7p+m2cGuM6Ka0giGXFYYzHIuwdmhXBH0i+VSvB4HUrXhbl5vs4jv4oybXdlMzaAzcV7abgEqsY9+b1bu7DxEgV9vuFGn2Wo7XPdWN+4EF94qjbSbrSwbXlEt7cLv57rSG40Lc81fj+vZUUNhsS2VW617d+WIj70lt+c3r0J2dt429pmY5P2lws9dao1qP0OMnsFPYWvffxr3xrtdr/6j+xvE+0vyL2lUUc/orHRuz6ZeYSw8PlVtTbWD+8Xcnc6duXZXoUTE08DrL8Dj8aML8gSyMCNXIAOYBiTDAegCkhXtvlppmP2hmab0LT2KtHbwBFKmfGZgg6+IMnjN26RKnMALo7H4dssmWW5CGrca7CTptgWPvwFcA8tNUQcAAA==',
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
    // Sticker Configuration
    packname: 'Knight Bot Mini',
    
    // Bot Behavior
    selfMode: false, // Private mode - only owner can use commands
    autoRead: false,
    autoTyping: false,
    autoBio: false,
    autoSticker: false,
    autoReact: false,
    autoReactMode: 'bot', // set bot or all via cmd
    autoDownload: false,
    
    // Group Settings Defaults
    defaultGroupSettings: {
      antilink: false,
      antilinkAction: 'delete', // 'delete', 'kick', 'warn'
      antitag: false,
      antitagAction: 'delete',
      antiall: false, // Owner only - blocks all messages from non-admins
      antiviewonce: false,
      antibot: false,
      anticall: false, // Anti-call feature
      antigroupmention: false, // Anti-group mention feature
      antigroupmentionAction: 'delete', // 'delete', 'kick'
      welcome: false,
      welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
      goodbye: false,
      goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
      antiSpam: false,
      antidelete: false,
      nsfw: false,
      detect: false,
      chatbot: false,
      autosticker: false // Auto-convert images/videos to stickers
    },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: ''
    },
    
    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/yourusername',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
