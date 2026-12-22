"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => NekoteBlogPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian7 = require("obsidian");

// src/api/http.ts
function headerValue(headers, name) {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower) return value;
  }
  return void 0;
}

// src/i18n/locales/en.ts
function plural(count, singular, pluralForm) {
  return count === 1 ? singular : pluralForm;
}
var en = {
  /** コマンドパレットのコマンド名とメニュー項目 */
  commands: {
    openDashboard: "Open dashboard",
    openSettings: "Open settings",
    publish: "Publish",
    publishNote: "Publish this note",
    insertFrontmatter: "Insert frontmatter",
    pickThumbnail: "Select thumbnail image",
    pickCover: "Select cover image",
    publishToNekoteBlog: "Publish to Nekote Blog",
    fileMenuPublishNote: "Nekote Blog: Publish this note",
    fileMenuPickThumbnail: "Nekote Blog: Select thumbnail image",
    fileMenuPickCover: "Nekote Blog: Select cover image"
  },
  /** 反映の入口メニュー（リボン・ノートヘッダー・ファイル右クリック）で、反映できない理由として出すラベル */
  publishMenu: {
    notConnected: "Not connected to a blog",
    contentRootNotSelected: "Content root not selected",
    /** ファイル右クリックは他のプラグインと共有のメニューなので、どのプラグインの表示かを接頭語で示す */
    fileMenuNotConnected: "Nekote Blog: Not connected to a blog"
  },
  /** `main.ts`が出す通知 */
  notices: {
    alreadyPublishing: "Nekote Blog: Already publishing.",
    connectFirst: "Nekote Blog: Connect to your blog from the settings first.",
    frontmatterInserted: "Nekote Blog: Frontmatter inserted.",
    frontmatterAlreadyPresent: "Nekote Blog: Frontmatter is already there.",
    frontmatterInsertFailed: "Nekote Blog: Could not insert frontmatter.",
    openSettingsManually: "Nekote Blog: Open settings > Community plugins > Nekote Blog to change the settings."
  },
  settings: {
    authorization: {
      heading: "Waiting for approval",
      starting: "Starting the connection\u2026",
      checkCode: "Check that the page opened in your browser shows the code below, then approve it.",
      approvalPage: "Approval page",
      openAgain: "Open again",
      cancel: "Cancel"
    },
    connection: {
      heading: "Connection",
      intro: "You need a Nekote Blog account and a blog. Connecting opens an approval page in your browser.",
      deviceName: "Device name",
      deviceNameDesc: "Shown on the approval page and in the device list on your dashboard.",
      connect: "Connect to Nekote Blog",
      connectDesc: "This connects only this device. Each device needs its own connection.",
      connectButton: "Connect",
      connectedBlog: "Connected blog",
      connectedBlogUnknown: "Connection details are not available.",
      blog: (title, subdomain) => `${title} (${subdomain}.nekote.blog)`,
      thisDevice: "This device",
      thisDeviceUnknown: "Unknown",
      checkStatus: "Check connection status",
      checkStatusDesc: "Asks the server whether this device is still connected and which content source is active.",
      checkStatusButton: "Check",
      disconnect: "Disconnect",
      disconnectDesc: "Removes this device's access to your blog. Published posts stay online. To publish again, connect once more.",
      disconnectButton: "Disconnect"
    },
    /** 「接続状態を確認」の結果Notice（`describeConnection()`） */
    status: {
      noSource: "Nekote Blog: Connected. No content source is set yet; your first publish will connect it.",
      otherSource: (type) => `Nekote Blog: Connected. Another source (${type}) is active; your first publish will switch it over.`,
      obsidianSource: (revision, contentRoot) => `Nekote Blog: Connected. Obsidian source is active (revision ${revision}, content root ${contentRoot}).`,
      unauthorized: "Nekote Blog: This device is no longer connected. Disconnect, then connect again."
    },
    content: {
      heading: "Content",
      contentRoot: "Content root",
      contentRootDesc: "The folder publishing starts from. Directly inside it, posts/ holds posts and pages/ holds pages. You cannot publish until you choose one.",
      contentRootNotSelected: "(not selected)",
      imageImportFolder: "Image import folder",
      imageImportFolderDesc: 'The folder where "Import an image file\u2026" saves images for thumbnails and cover images.',
      imageImportFolderDefault: "assets under the content root (default)",
      folderNotFound: (path) => `${path} (not found)`,
      autoInsertFrontmatter: "Insert frontmatter into new notes automatically",
      autoInsertFrontmatterDesc: "Adds publishing frontmatter such as draft: true to empty notes created in posts or pages, and to notes moved into them. Only missing keys are added."
    },
    publishing: {
      heading: "Publishing",
      lastPublish: "Last publish",
      lastPublishNever: "Not published yet.",
      lastPublishAt: (dateTime, revision) => `${dateTime} (revision ${revision})`,
      publish: "Publish to Nekote Blog",
      publishDesc: "Sends the notes under posts/ and pages/ in the content root, plus the files they reference. You can review them before sending.",
      publishButton: "Publish"
    },
    advanced: {
      heading: "Advanced",
      server: "Server",
      serverLocked: "Cannot be changed while connected. Disconnect first to change it.",
      production: "Production",
      staging: "Staging"
    },
    notices: {
      connected: (blogTitle) => `Nekote Blog: Connected to ${blogTitle}.`,
      denied: "Nekote Blog: The approval was denied.",
      expired: "Nekote Blog: The approval expired. Please try again.",
      disconnected: "Nekote Blog: Disconnected.",
      disconnectedButNotRevoked: (reason) => `Nekote Blog: This device was disconnected here, but removing it on the server failed (${reason}). Remove it from the device list on your dashboard.`,
      unknownReason: "unknown reason",
      unexpectedError: "Something went wrong. Please wait a moment and try again."
    }
  },
  publish: {
    selectContentRootFirst: "Select a content root in the plugin settings first.",
    checkingConnection: "Checking connection\u2026",
    checkingPreviousPublish: "Checking the status of the previous publish\u2026",
    retryingPreviousPublish: "Nekote Blog: Could not check the previous publish. Retrying automatically.",
    readingNotes: "Reading notes\u2026",
    readingAssets: "Reading referenced assets\u2026",
    started: (fileCount) => fileCount > 0 ? `Started sending ${fileCount} ${plural(fileCount, "file", "files")}.` : "Publishing started.",
    cancelled: "Publish cancelled.",
    vaultRoot: "(vault root)",
    /** 文中に差し込むコンテンツルートのpath。vaultルートは`vaultRoot`をそのまま使う */
    quotedPath: (path) => `"${path}"`,
    blog: (title, subdomain) => `Publishing to: ${title} (${subdomain}.nekote.blog)`,
    scanConfirm: {
      noteTitle: "Read these notes?",
      assetTitle: "Read these referenced files?",
      noteAmount: (contentRoot, count, size) => `${contentRoot}: ${count} ${plural(count, "note", "notes")} (${size})`,
      assetAmount: (contentRoot, count, size) => `${contentRoot}: ${count} referenced ${plural(count, "file", "files")} (${size})`,
      noteWarning: "Make sure this is the correct folder.",
      confirmLabel: "Read files"
    },
    confirmPublish: {
      title: "Publish to Nekote Blog",
      summary: (publishedCount, draftCount) => `${publishedCount} public / ${draftCount} ${plural(draftCount, "draft", "drafts")}`,
      deletedArticles: "Posts to delete from the blog",
      confirmLabel: "Publish"
    },
    /** 「このノートだけ反映」（部分反映）の文言 */
    partial: {
      needsFullPublish: "Nekote Blog: Publish the whole vault once before you publish a single note.",
      contentRootChanged: "Nekote Blog: The content root has changed. Run Publish to publish everything first.",
      notAllowed: "Nekote Blog: You cannot publish a single note right now. Run Publish to publish everything.",
      confirm: {
        title: "Publish this note",
        summary: (title, path) => `"${title}" (${path})`,
        draftNote: "This draft will not be public on your blog.",
        note: "Moves, renames and deletions require a full publish.",
        confirmLabel: "Publish"
      },
      anotherDevice: {
        detail: "This note will be overwritten with the version on this device.",
        confirmLabel: "Publish this note"
      },
      preflightCounts: (added, updated, unchanged) => `${added} added / ${updated} updated / ${unchanged} unchanged`,
      reportApplied: "This note was published"
    },
    sameVault: {
      title: "Is this the same vault already connected?",
      serverContentRoot: (contentRoot) => `Connected content root: ${contentRoot}`,
      confirmLabel: "Continue as the same vault"
    },
    differentVault: {
      title: "This is not the connected vault",
      intro: "All blog posts will be deleted and replaced with the contents of this vault.",
      warning: "If this fails partway through, your blog may temporarily have no posts.",
      confirmLabel: "Replace with this vault"
    },
    contentRootChange: {
      title: "Change the content root",
      detail: (from, to) => `${from} \u2192 ${to}`,
      warning: "Posts outside the new publish selection are deleted from the blog.",
      confirmLabel: "Change and continue"
    },
    overwrite: {
      publishedFromAnotherDevice: "Published from another device",
      anotherPublishApplied: "Another publish has completed",
      warning: "Your blog will be overwritten with this vault. To keep changes from another device, sync your vault first.",
      added: (count) => `Added ${count} ${plural(count, "file", "files")}`,
      updated: (count) => `Updated ${count} ${plural(count, "file", "files")}`,
      deleted: (count) => `Deleted ${count} ${plural(count, "file", "files")}`,
      confirmLabel: "Overwrite with this vault"
    },
    /** サーバーが返す`confirmationReasons`の説明文 */
    reasons: {
      sourceSwitch: "Switching from another content source: the existing posts are deleted and rebuilt. If this fails partway through, your blog may temporarily have no posts.",
      contentRootChanged: "The content root will change.",
      largeDelete: "A large number of posts will be deleted.",
      largeChange: "A large number of posts will be added or updated.",
      largeUpload: "A large amount of file data will be sent."
    },
    preflight: {
      initialTitle: "Confirm your first publish",
      title: "Review what will be published",
      articles: (publishedCount, draftCount) => `Posts to publish: ${publishedCount} public / ${draftCount} ${plural(draftCount, "draft", "drafts")}`,
      draftPrefix: "[Draft] ",
      article: (title, path) => `${title} (${path})`,
      counts: (added, updated, deleted, unchanged) => `${added} added / ${updated} updated / ${deleted} deleted / ${unchanged} unchanged`,
      filesToSend: (count, size) => `Files to send: ${count} (${size})`,
      confirmLabel: "Publish",
      replaceLabel: "Replace all posts"
    },
    report: {
      applied: "Published",
      appliedCount: (count) => `Synced ${count} ${plural(count, "post", "posts")}`,
      someFailed: "Some posts could not be published",
      previous: {
        applied: "The previous full publish is complete",
        partialApplied: "The previous single-note publish is complete",
        someFailed: "Some posts failed to publish last time",
        failed: "The previous publish failed",
        applying: "The previous publish is still in progress",
        unconfirmed: "Could not confirm the previous publish result",
        retry: "Your current changes have not been sent. Run the command again to publish them.",
        wait: "Your current changes have not been sent. Wait a moment and try publishing again."
      },
      counts: {
        succeeded: (count) => `${count} succeeded`,
        failed: (count) => `${count} failed`
      },
      failed: "Could not publish",
      applying: "Publishing on Nekote Blog",
      unconfirmed: "Could not confirm the publish result",
      applyingDetail: "Sending is complete. The next time you publish, the plugin will check this request first.",
      stopped: "Publish stopped",
      uploadStopped: "Sending files stopped partway",
      uploadProgress: (uploaded, total) => `${uploaded} of ${total} files were sent. Publish again to send the remaining files.`,
      unchanged: "The published posts are unchanged."
    },
    modeMismatch: "The server could not confirm the publish mode, so nothing was sent. Update the plugin, or run Publish to publish everything.",
    pushInProgress: "The previous publish is still being processed on the server. Wait a moment and run it again.",
    unexpectedError: "Nekote Blog: Something went wrong."
  },
  /** Push中の進捗 */
  push: {
    begin: "Checking what to publish\u2026",
    upload: "Sending files\u2026",
    finalize: "Verifying files\u2026",
    apply: "Publishing to your blog\u2026",
    retrying: "Waiting to retry\u2026"
  },
  /** 走査を止めた理由 */
  scan: {
    tooManyMarkdown: (count, limit) => `There are ${count} Markdown files to publish, which is over the limit of ${limit}.`,
    markdownTooLarge: (limit, path) => `This Markdown file is over the ${limit} limit: ${path}`,
    tooManyAssets: (count, limit) => `There are ${count} referenced assets, which is over the limit of ${limit}.`,
    assetTooLarge: (limit, path) => `This asset is over the ${limit} limit: ${path}`,
    caseCollision: (first, second) => `Paths that differ only in letter case cannot be published together. Rename one of them: ${first} / ${second}`,
    normalizationCollision: (first, second) => `Two files end up with the same name after Unicode normalization. Rename one of them: ${first} / ${second}`,
    unsupportedPathCharacters: (path) => `The path contains unsupported characters: ${path}`,
    notPublishTarget: (path) => `This note is not one of the notes that get published: ${path}`,
    unreadable: (path) => `Could not read this file. Cloud sync may not have finished. Download all files to this device, then try again. File: ${path}`,
    vaultChanged: 'The vault changed while publishing. Run "Publish to Nekote Blog" again.'
  },
  /** 記事ごとの指摘（`ArticleIssue.message`） */
  normalize: {
    nestedCallout: "Nested callouts were rendered as regular blockquotes.",
    unsupportedCalloutType: (identifier) => `This callout type is not supported, so it was rendered as a "note" callout: ${identifier}`,
    noteEmbed: "A note embed was not expanded and became a link instead.",
    unresolvedLink: (linkpath) => `Could not resolve the link target: ${linkpath}`,
    unresolvedHeading: (heading) => `Could not resolve the link to the heading: ${heading}`,
    unusablePathCharacters: (path) => `The path contains characters that cannot be used, so the reference was dropped: ${path}`,
    blockReferenceTextOnly: "A block reference cannot be displayed, so only its text was kept.",
    blockReferenceToTop: "A block reference became a link to the top of the post.",
    unpublishedNoteLink: (path) => `A link to a note outside posts/ and pages/ was replaced with its text only: ${path}`,
    svgTextOnly: (path) => `SVG cannot be published, so only its text was kept: ${path}`,
    unsupportedFormatTextOnly: (path) => `This file format is not supported, so only its text was kept: ${path}`,
    ignoredOption: (option) => `The part after "#" in this link has no equivalent on Nekote Blog, so it was ignored: ${option}`,
    imageSizeIgnored: "Image size options are not applied.",
    outsideVault: (text) => `A reference that points outside the vault cannot be imported: ${text}`,
    referencedFileNotFound: (path) => `A file referenced by this note was not found: ${path}`,
    svgDropped: (path) => `SVG cannot be published, so the reference was dropped: ${path}`,
    tooManyAssets: (limit) => `This note references more than ${limit} assets. Reduce the number of referenced assets.`,
    assetLimitReached: "The referenced asset limit was reached, so the frontmatter image was skipped.",
    frontmatterImageUnusableUrl: (key) => `The frontmatter ${key} must be a relative path or an https URL, so it was skipped.`,
    frontmatterImageUnresolved: (key, value) => `Could not resolve the frontmatter ${key} image, so it was skipped: ${value}`,
    frontmatterImageNotRaster: (key, value) => `The frontmatter ${key} must be a PNG, JPG, JPEG, GIF, WebP or AVIF image, so it was skipped: ${value}`,
    frontmatterImageNotFound: (key, path) => `The frontmatter ${key} image was not found, so it was skipped: ${path}`,
    frontmatterUnreadable: "Could not read the frontmatter."
  },
  frontmatter: {
    missingClosingDelimiter: "The frontmatter is missing its closing --- delimiter.",
    mustBeString: (key) => `The frontmatter ${key} must be a string.`,
    invalidYaml: "Could not parse the frontmatter YAML.",
    mustBeMapping: "The frontmatter must be a list of key-value pairs.",
    draftMustBeBoolean: "The frontmatter draft must be true or false."
  },
  /** プラグインが自分で作る通信エラー文（サーバーが表示言語で返す`message`はそのまま出す） */
  api: {
    unreadableResponse: "Could not read the response from the server.",
    emptyResponse: "The server returned an empty response.",
    unsupportedVersion: "This version of the plugin is not supported. Update the plugin.",
    unauthorized: "The connection is no longer valid. Reconnect from the plugin settings in Obsidian.",
    unreachable: "Could not reach the server. Check your network connection.",
    httpError: (status) => `The server returned an error (HTTP ${status}).`
  },
  connection: {
    unreachable: "Could not reach the server."
  },
  vault: {
    unreadableFile: (path) => `Could not read this file: ${path}`
  },
  confirmModal: {
    cancel: "Cancel"
  },
  reportModal: {
    errors: "Publishing errors",
    noteErrors: "Errors in your notes",
    warnings: "Notices",
    conversions: (count) => `Conversion notes for ${count} ${plural(count, "post", "posts")}`,
    article: (title, count) => `${title} (${count})`
  },
  imageModal: {
    importItem: "Import an image file\u2026",
    unsupportedFormat: "Nekote Blog: Supported formats are PNG, JPG, JPEG, GIF, WebP and AVIF.",
    importFailed: "Nekote Blog: Could not import the image.",
    thumbnail: {
      placeholder: "Select an image for the thumbnail\u2026",
      applied: "Nekote Blog: Thumbnail set.",
      failed: "Nekote Blog: Could not set the thumbnail."
    },
    cover: {
      placeholder: "Select an image for the cover image\u2026",
      applied: "Nekote Blog: Cover image set.",
      failed: "Nekote Blog: Could not set the cover image."
    }
  },
  list: {
    andMore: (count) => `and ${count} more`
  }
};

// src/i18n/locales/ja.ts
var publishAll = "Nekote Blog\u3078\u5168\u4F53\u3092\u53CD\u6620";
var needsFullPublish = `Nekote Blog: \u300C\u3053\u306E\u30CE\u30FC\u30C8\u3060\u3051\u53CD\u6620\u300D\u3092\u4F7F\u3046\u306B\u306F\u3001\u5148\u306B\u300C${publishAll}\u300D\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002`;
var ja = {
  commands: {
    openDashboard: "\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u958B\u304F",
    openSettings: "\u8A2D\u5B9A\u3092\u958B\u304F",
    publish: "\u5168\u4F53\u3092\u53CD\u6620",
    publishNote: "\u3053\u306E\u30CE\u30FC\u30C8\u3060\u3051\u53CD\u6620",
    insertFrontmatter: "Front Matter\u3092\u633F\u5165",
    pickThumbnail: "\u30B5\u30E0\u30CD\u30A4\u30EB\u753B\u50CF\u3092\u9078\u629E",
    pickCover: "\u30AB\u30D0\u30FC\u753B\u50CF\u3092\u9078\u629E",
    publishToNekoteBlog: publishAll,
    fileMenuPublishNote: "Nekote Blog: \u3053\u306E\u30CE\u30FC\u30C8\u3060\u3051\u53CD\u6620",
    fileMenuPickThumbnail: "Nekote Blog: \u30B5\u30E0\u30CD\u30A4\u30EB\u753B\u50CF\u3092\u9078\u629E",
    fileMenuPickCover: "Nekote Blog: \u30AB\u30D0\u30FC\u753B\u50CF\u3092\u9078\u629E"
  },
  publishMenu: {
    notConnected: "\u30D6\u30ED\u30B0\u306B\u63A5\u7D9A\u3057\u3066\u3044\u307E\u305B\u3093",
    contentRootNotSelected: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u304C\u672A\u8A2D\u5B9A\u3067\u3059",
    fileMenuNotConnected: "Nekote Blog: \u30D6\u30ED\u30B0\u306B\u63A5\u7D9A\u3057\u3066\u3044\u307E\u305B\u3093"
  },
  notices: {
    alreadyPublishing: "Nekote Blog: \u3059\u3067\u306B\u53CD\u6620\u3092\u5B9F\u884C\u3057\u3066\u3044\u307E\u3059\u3002",
    connectFirst: "Nekote Blog: \u5148\u306BObsidian\u306E\u8A2D\u5B9A\u753B\u9762\u304B\u3089\u30D6\u30ED\u30B0\u306B\u63A5\u7D9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    frontmatterInserted: "Nekote Blog: Front Matter\u3092\u633F\u5165\u3057\u307E\u3057\u305F\u3002",
    frontmatterAlreadyPresent: "Nekote Blog: Front Matter\u306F\u633F\u5165\u6E08\u307F\u3067\u3059\u3002",
    frontmatterInsertFailed: "Nekote Blog: Front Matter\u3092\u633F\u5165\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    openSettingsManually: "Nekote Blog: \u8A2D\u5B9A \u2192 \u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u30D7\u30E9\u30B0\u30A4\u30F3 \u2192 Nekote Blog\u304B\u3089\u8A2D\u5B9A\u3092\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  settings: {
    authorization: {
      heading: "\u627F\u8A8D\u3092\u5F85\u3063\u3066\u3044\u307E\u3059",
      starting: "\u63A5\u7D9A\u3092\u958B\u59CB\u3057\u3066\u3044\u307E\u3059\u2026",
      checkCode: "\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306B\u6B21\u306E\u30B3\u30FC\u30C9\u304C\u8868\u793A\u3055\u308C\u3066\u3044\u308B\u3053\u3068\u3092\u78BA\u8A8D\u3057\u3066\u3001\u627F\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      approvalPage: "\u627F\u8A8D\u30DA\u30FC\u30B8",
      openAgain: "\u3082\u3046\u4E00\u5EA6\u958B\u304F",
      cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB"
    },
    connection: {
      heading: "\u63A5\u7D9A",
      intro: "Nekote Blog\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u30D6\u30ED\u30B0\u304C\u5FC5\u8981\u3067\u3059\u3002\u300C\u63A5\u7D9A\u300D\u3092\u62BC\u3059\u3068\u3001\u30D6\u30E9\u30A6\u30B6\u3067\u627F\u8A8D\u753B\u9762\u304C\u958B\u304D\u307E\u3059\u3002",
      deviceName: "\u7AEF\u672B\u540D",
      deviceNameDesc: "\u627F\u8A8D\u753B\u9762\u3068\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u306E\u7AEF\u672B\u4E00\u89A7\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
      connect: "Nekote Blog\u3068\u63A5\u7D9A",
      connectDesc: "\u3053\u306E\u7AEF\u672B\u3060\u3051\u306E\u63A5\u7D9A\u3067\u3059\u3002\u5225\u306E\u7AEF\u672B\u3067\u306F\u6539\u3081\u3066\u63A5\u7D9A\u3057\u307E\u3059\u3002",
      connectButton: "\u63A5\u7D9A",
      connectedBlog: "\u63A5\u7D9A\u5148\u306E\u30D6\u30ED\u30B0",
      connectedBlogUnknown: "\u63A5\u7D9A\u60C5\u5831\u3092\u53D6\u5F97\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002",
      blog: (title, subdomain) => `${title}\uFF08${subdomain}.nekote.blog\uFF09`,
      thisDevice: "\u3053\u306E\u7AEF\u672B",
      thisDeviceUnknown: "\u4E0D\u660E",
      checkStatus: "\u63A5\u7D9A\u72B6\u614B\u3092\u78BA\u8A8D",
      checkStatusDesc: "\u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u304C\u6709\u52B9\u304B\u3069\u3046\u304B\u3068\u3001\u30D6\u30ED\u30B0\u3067\u4F7F\u7528\u4E2D\u306E\u8A18\u4E8B\u30BD\u30FC\u30B9\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",
      checkStatusButton: "\u78BA\u8A8D",
      disconnect: "\u63A5\u7D9A\u3092\u89E3\u9664",
      disconnectDesc: "\u3053\u306E\u7AEF\u672B\u304B\u3089\u306F\u53CD\u6620\u3067\u304D\u306A\u304F\u306A\u308A\u307E\u3059\u3002\u516C\u958B\u4E2D\u306E\u8A18\u4E8B\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002\u518D\u3073\u53CD\u6620\u3059\u308B\u306B\u306F\u63A5\u7D9A\u3057\u76F4\u3057\u307E\u3059\u3002",
      disconnectButton: "\u89E3\u9664"
    },
    status: {
      noSource: "Nekote Blog: \u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u306F\u6709\u52B9\u3067\u3059\u3002\u8A18\u4E8B\u30BD\u30FC\u30B9\u306F\u672A\u8A2D\u5B9A\u3067\u3059\u3002\u521D\u56DE\u306E\u53CD\u6620\u6642\u306BObsidian\u304C\u8A2D\u5B9A\u3055\u308C\u307E\u3059\u3002",
      otherSource: (type) => {
        const source = type === "github" ? "GitHub" : type === "notion" ? "Notion" : type;
        return `Nekote Blog: \u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u306F\u6709\u52B9\u3067\u3059\u3002\u73FE\u5728\u306E\u8A18\u4E8B\u30BD\u30FC\u30B9\u306F${source}\u3067\u3059\u3002\u521D\u56DE\u306E\u53CD\u6620\u6642\u306BObsidian\u306B\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002`;
      },
      obsidianSource: (revision, contentRoot) => `Nekote Blog: \u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u306F\u6709\u52B9\u3067\u3059\u3002\u8A18\u4E8B\u30BD\u30FC\u30B9\u306FObsidian\u3067\u3059\uFF08\u53CD\u6620\u756A\u53F7${revision} / \u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8: ${contentRoot}\uFF09\u3002`,
      unauthorized: "Nekote Blog: \u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u306F\u7121\u52B9\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u3002\u63A5\u7D9A\u3092\u89E3\u9664\u3057\u3066\u304B\u3089\u3001\u3082\u3046\u4E00\u5EA6\u63A5\u7D9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    },
    content: {
      heading: "\u8A18\u4E8B",
      contentRoot: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8",
      contentRootDesc: "\u516C\u958B\u3059\u308B\u30CE\u30FC\u30C8\u3092\u307E\u3068\u3081\u308B\u30D5\u30A9\u30EB\u30C0\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u76F4\u4E0B\u306Eposts/\u306B\u3042\u308B\u30CE\u30FC\u30C8\u306F\u8A18\u4E8B\u3001pages/\u306B\u3042\u308B\u30CE\u30FC\u30C8\u306F\u56FA\u5B9A\u30DA\u30FC\u30B8\u306B\u306A\u308A\u307E\u3059\u3002\u9078\u629E\u3059\u308B\u307E\u3067\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3002",
      contentRootNotSelected: "\uFF08\u672A\u9078\u629E\uFF09",
      imageImportFolder: "\u753B\u50CF\u306E\u53D6\u308A\u8FBC\u307F\u5148",
      imageImportFolderDesc: "\u30B5\u30E0\u30CD\u30A4\u30EB\u30FB\u30AB\u30D0\u30FC\u753B\u50CF\u306E\u9078\u629E\u3067\u300C\u753B\u50CF\u30D5\u30A1\u30A4\u30EB\u3092\u53D6\u308A\u8FBC\u3080\u2026\u300D\u3092\u9078\u3093\u3060\u3068\u304D\u306E\u4FDD\u5B58\u5148\u30D5\u30A9\u30EB\u30C0\u3067\u3059\u3002",
      imageImportFolderDefault: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u76F4\u4E0B\u306Eassets/\uFF08\u65E2\u5B9A\uFF09",
      folderNotFound: (path) => `${path}\uFF08\u898B\u3064\u304B\u308A\u307E\u305B\u3093\uFF09`,
      autoInsertFrontmatter: "Front Matter\u3092\u81EA\u52D5\u633F\u5165",
      autoInsertFrontmatterDesc: "posts/\u30FBpages/\u5185\u3067\u65B0\u3057\u304F\u4F5C\u3063\u305F\u7A7A\u306E\u30CE\u30FC\u30C8\u3068\u3001\u5BFE\u8C61\u5916\u306E\u30D5\u30A9\u30EB\u30C0\u304B\u3089\u79FB\u52D5\u3057\u3066\u304D\u305F\u30CE\u30FC\u30C8\u306B\u3001\u516C\u958B\u7528\u306EFront Matter\uFF08draft: true\u306A\u3069\uFF09\u3092\u8FFD\u52A0\u3057\u307E\u3059\u3002\u65E2\u5B58\u306E\u5024\u306F\u5909\u66F4\u305B\u305A\u3001\u4E0D\u8DB3\u3057\u3066\u3044\u308B\u9805\u76EE\u3060\u3051\u3092\u88DC\u3044\u307E\u3059\u3002"
    },
    publishing: {
      heading: "\u516C\u958B",
      lastPublish: "\u6700\u7D42\u53CD\u6620",
      lastPublishNever: "\u307E\u3060\u53CD\u6620\u3057\u3066\u3044\u307E\u305B\u3093\u3002",
      lastPublishAt: (dateTime, revision) => `${dateTime}\uFF08\u53CD\u6620\u756A\u53F7${revision}\uFF09`,
      publish: publishAll,
      publishDesc: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u306Eposts/\u30FBpages/\u306B\u3042\u308B\u30CE\u30FC\u30C8\u3068\u3001\u30CE\u30FC\u30C8\u304C\u53C2\u7167\u3059\u308B\u30D5\u30A1\u30A4\u30EB\u3092\u9001\u308A\u307E\u3059\u3002\u9001\u4FE1\u524D\u306B\u516C\u958B\u30FB\u4E0B\u66F8\u304D\u306E\u4EF6\u6570\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
      publishButton: "\u5168\u4F53\u3092\u53CD\u6620"
    },
    advanced: {
      heading: "\u8A73\u7D30",
      server: "\u63A5\u7D9A\u5148",
      serverLocked: "\u63A5\u7D9A\u4E2D\u306F\u5909\u66F4\u3067\u304D\u307E\u305B\u3093\u3002\u5909\u66F4\u3059\u308B\u306B\u306F\u4E00\u5EA6\u63A5\u7D9A\u3092\u89E3\u9664\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      production: "\u672C\u756A",
      staging: "staging\uFF08\u691C\u8A3C\u7528\uFF09"
    },
    notices: {
      connected: (blogTitle) => `Nekote Blog: \u300C${blogTitle}\u300D\u306B\u63A5\u7D9A\u3057\u307E\u3057\u305F\u3002`,
      denied: "Nekote Blog: \u627F\u8A8D\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002",
      expired: "Nekote Blog: \u627F\u8A8D\u306E\u6709\u52B9\u671F\u9650\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
      disconnected: "Nekote Blog: \u63A5\u7D9A\u3092\u89E3\u9664\u3057\u307E\u3057\u305F\u3002",
      disconnectedButNotRevoked: (reason) => `Nekote Blog: \u3053\u306E\u7AEF\u672B\u306E\u63A5\u7D9A\u60C5\u5831\u3092\u524A\u9664\u3057\u307E\u3057\u305F\u304C\u3001\u30B5\u30FC\u30D0\u30FC\u5074\u3067\u63A5\u7D9A\u3092\u89E3\u9664\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${reason.replace(/。$/, "")}\uFF09\u3002\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u306E\u7AEF\u672B\u4E00\u89A7\u304B\u3089\u89E3\u9664\u3057\u3066\u304F\u3060\u3055\u3044\u3002`,
      unknownReason: "\u539F\u56E0\u4E0D\u660E",
      unexpectedError: "\u4E88\u671F\u3057\u306A\u3044\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002\u3057\u3070\u3089\u304F\u5F85\u3063\u3066\u304B\u3089\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002"
    }
  },
  publish: {
    selectContentRootFirst: "Nekote Blog: \u5148\u306BObsidian\u306E\u8A2D\u5B9A\u753B\u9762\u3067\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
    checkingConnection: "\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",
    checkingPreviousPublish: "\u524D\u56DE\u306E\u53CD\u6620\u306E\u72B6\u6CC1\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",
    retryingPreviousPublish: "Nekote Blog: \u524D\u56DE\u306E\u53CD\u6620\u72B6\u6CC1\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u81EA\u52D5\u3067\u518D\u8A66\u884C\u3057\u307E\u3059\u3002",
    readingNotes: "\u30CE\u30FC\u30C8\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026",
    readingAssets: "\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026",
    started: (fileCount) => fileCount > 0 ? `Nekote Blog: ${fileCount}\u4EF6\u306E\u30D5\u30A1\u30A4\u30EB\u306E\u9001\u4FE1\u3092\u958B\u59CB\u3057\u307E\u3057\u305F` : "Nekote Blog: \u53CD\u6620\u3092\u958B\u59CB\u3057\u307E\u3057\u305F",
    cancelled: "Nekote Blog: \u53CD\u6620\u3092\u30AD\u30E3\u30F3\u30BB\u30EB\u3057\u307E\u3057\u305F\u3002",
    vaultRoot: "\uFF08vault\u306E\u30EB\u30FC\u30C8\uFF09",
    quotedPath: (path) => `\u300C${path}\u300D`,
    blog: (title, subdomain) => `\u53CD\u6620\u5148: ${title}\uFF08${subdomain}.nekote.blog\uFF09`,
    scanConfirm: {
      noteTitle: "\u30CE\u30FC\u30C8\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059\u304B\uFF1F",
      assetTitle: "\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059\u304B\uFF1F",
      noteAmount: (contentRoot, count, size) => `${contentRoot}\u306E\u30CE\u30FC\u30C8: ${count}\u4EF6\uFF08${size}\uFF09`,
      assetAmount: (contentRoot, count, size) => `${contentRoot}\u306E\u53C2\u7167\u30D5\u30A1\u30A4\u30EB: ${count}\u4EF6\uFF08${size}\uFF09`,
      noteWarning: "\u5BFE\u8C61\u30D5\u30A9\u30EB\u30C0\u304C\u6B63\u3057\u3044\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      confirmLabel: "\u8AAD\u307F\u53D6\u308B"
    },
    confirmPublish: {
      title: publishAll,
      summary: (publishedCount, draftCount) => `\u516C\u958B${publishedCount}\u4EF6 / \u4E0B\u66F8\u304D${draftCount}\u4EF6`,
      deletedArticles: "\u30D6\u30ED\u30B0\u304B\u3089\u524A\u9664\u3055\u308C\u308B\u8A18\u4E8B",
      confirmLabel: "\u5168\u4F53\u3092\u53CD\u6620\u3059\u308B"
    },
    partial: {
      needsFullPublish,
      contentRootChanged: `Nekote Blog: \u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u304C\u5909\u308F\u3063\u3066\u3044\u307E\u3059\u3002\u5148\u306B\u300C${publishAll}\u300D\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002`,
      notAllowed: needsFullPublish,
      confirm: {
        title: "\u3053\u306E\u30CE\u30FC\u30C8\u3060\u3051\u53CD\u6620",
        summary: (title, path) => `\u300C${title}\u300D\uFF08${path}\uFF09`,
        draftNote: "\u4E0B\u66F8\u304D\u306E\u305F\u3081\u3001\u30D6\u30ED\u30B0\u3067\u306F\u975E\u516C\u958B\u306B\u306A\u308A\u307E\u3059\u3002",
        note: "\u30CE\u30FC\u30C8\u306E\u79FB\u52D5\u30FB\u6539\u540D\u30FB\u524A\u9664\u5F8C\u306F\u3001\u5168\u4F53\u3092\u53CD\u6620\u3057\u306A\u3044\u3068\u4EE5\u524D\u306E\u8A18\u4E8B\u304C\u30D6\u30ED\u30B0\u306B\u6B8B\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002",
        confirmLabel: "\u53CD\u6620\u3059\u308B"
      },
      anotherDevice: {
        detail: "\u30D6\u30ED\u30B0\u4E0A\u306E\u8A18\u4E8B\u3092\u3001\u3053\u306E\u7AEF\u672B\u306E\u30CE\u30FC\u30C8\u306E\u5185\u5BB9\u3067\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002",
        confirmLabel: "\u3053\u306E\u30CE\u30FC\u30C8\u3060\u3051\u53CD\u6620\u3059\u308B"
      },
      preflightCounts: (added, updated, unchanged) => `\u8FFD\u52A0${added}\u4EF6 / \u66F4\u65B0${updated}\u4EF6 / \u5909\u66F4\u306A\u3057${unchanged}\u4EF6`,
      reportApplied: "\u3053\u306E\u30CE\u30FC\u30C8\u3092\u53CD\u6620\u3057\u307E\u3057\u305F"
    },
    sameVault: {
      title: "\u63A5\u7D9A\u6E08\u307F\u306Evault\u3068\u540C\u3058\u3082\u306E\u3067\u3059\u304B\uFF1F",
      serverContentRoot: (contentRoot) => `\u63A5\u7D9A\u6E08\u307F\u306E\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8: ${contentRoot}`,
      confirmLabel: "\u540C\u3058vault\u3068\u3057\u3066\u7D9A\u3051\u308B"
    },
    differentVault: {
      title: "\u63A5\u7D9A\u3055\u308C\u3066\u3044\u308Bvault\u3068\u9055\u3044\u307E\u3059",
      intro: "\u30D6\u30ED\u30B0\u306E\u5168\u8A18\u4E8B\u3092\u3001\u3053\u306Evault\u306E\u5185\u5BB9\u306B\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002",
      warning: "\u5207\u308A\u66FF\u3048\u5F8C\u3001\u53D6\u308A\u8FBC\u3081\u306A\u304B\u3063\u305F\u8A18\u4E8B\u306F\u53D6\u308A\u8FBC\u307F\u76F4\u3059\u307E\u3067\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002",
      confirmLabel: "\u3053\u306Evault\u3067\u7F6E\u304D\u63DB\u3048\u308B"
    },
    contentRootChange: {
      title: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u306E\u5909\u66F4",
      detail: (from, to) => `${from} \u2192 ${to}`,
      warning: "\u65B0\u3057\u3044\u53CD\u6620\u5BFE\u8C61\u306B\u306A\u3044\u8A18\u4E8B\u306F\u3001\u30D6\u30ED\u30B0\u304B\u3089\u524A\u9664\u3055\u308C\u307E\u3059\u3002",
      confirmLabel: "\u5909\u66F4\u3057\u3066\u7D9A\u3051\u308B"
    },
    overwrite: {
      publishedFromAnotherDevice: "\u4ED6\u306E\u7AEF\u672B\u304B\u3089\u53CD\u6620\u3055\u308C\u3066\u3044\u307E\u3059",
      anotherPublishApplied: "\u5225\u306E\u53CD\u6620\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F",
      warning: "\u30D6\u30ED\u30B0\u3092\u3053\u306Evault\u306E\u5185\u5BB9\u3067\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002\u4ED6\u306E\u7AEF\u672B\u306E\u5909\u66F4\u3092\u6B8B\u3059\u306B\u306F\u3001\u5148\u306Bvault\u3092\u540C\u671F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      added: (count) => `\u8FFD\u52A0${count}\u4EF6`,
      updated: (count) => `\u66F4\u65B0${count}\u4EF6`,
      deleted: (count) => `\u524A\u9664${count}\u4EF6`,
      confirmLabel: "\u3053\u306Evault\u306E\u5185\u5BB9\u3067\u4E0A\u66F8\u304D\u3059\u308B"
    },
    reasons: {
      sourceSwitch: "\u8A18\u4E8B\u30BD\u30FC\u30B9\u3092\u5207\u308A\u66FF\u3048\u3001\u30D6\u30ED\u30B0\u306E\u5168\u8A18\u4E8B\u3092\u3053\u306Evault\u306E\u5185\u5BB9\u306B\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002\u5207\u308A\u66FF\u3048\u5F8C\u3001\u53D6\u308A\u8FBC\u3081\u306A\u304B\u3063\u305F\u8A18\u4E8B\u306F\u53D6\u308A\u8FBC\u307F\u76F4\u3059\u307E\u3067\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002",
      contentRootChanged: "\u30B3\u30F3\u30C6\u30F3\u30C4\u30EB\u30FC\u30C8\u304C\u5909\u308F\u308A\u307E\u3059\u3002",
      largeDelete: "\u30D6\u30ED\u30B0\u304B\u3089\u524A\u9664\u3055\u308C\u308B\u8A18\u4E8B\u306E\u4EF6\u6570\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      largeChange: "\u591A\u6570\u306E\u8A18\u4E8B\u304C\u8FFD\u52A0\u30FB\u66F4\u65B0\u3055\u308C\u307E\u3059\u3002",
      largeUpload: "\u9001\u4FE1\u3059\u308B\u30D5\u30A1\u30A4\u30EB\u306E\u5408\u8A08\u30B5\u30A4\u30BA\u304C\u5927\u304D\u304F\u306A\u3063\u3066\u3044\u307E\u3059\u3002"
    },
    preflight: {
      initialTitle: "\u521D\u3081\u3066\u306E\u53CD\u6620",
      title: "\u53CD\u6620\u5185\u5BB9\u306E\u78BA\u8A8D",
      articles: (publishedCount, draftCount) => `\u53CD\u6620\u3059\u308B\u8A18\u4E8B: \u516C\u958B${publishedCount}\u4EF6 / \u4E0B\u66F8\u304D${draftCount}\u4EF6`,
      draftPrefix: "\uFF3B\u4E0B\u66F8\u304D\uFF3D",
      article: (title, path) => `${title}\uFF08${path}\uFF09`,
      counts: (added, updated, deleted, unchanged) => `\u8FFD\u52A0${added}\u4EF6 / \u66F4\u65B0${updated}\u4EF6 / \u524A\u9664${deleted}\u4EF6 / \u5909\u66F4\u306A\u3057${unchanged}\u4EF6`,
      filesToSend: (count, size) => `\u9001\u4FE1\u3059\u308B\u30D5\u30A1\u30A4\u30EB: ${count}\u4EF6\uFF08${size}\uFF09`,
      confirmLabel: "\u53CD\u6620\u3059\u308B",
      replaceLabel: "\u5168\u8A18\u4E8B\u3092\u7F6E\u304D\u63DB\u3048\u308B"
    },
    report: {
      applied: "\u53CD\u6620\u3057\u307E\u3057\u305F",
      appliedCount: (count) => `${count}\u4EF6\u306E\u8A18\u4E8B\u3092\u53CD\u6620\u3057\u307E\u3057\u305F`,
      someFailed: "\u4E00\u90E8\u306E\u8A18\u4E8B\u3092\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
      previous: {
        applied: "\u524D\u56DE\u306E\u53CD\u6620\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\uFF08\u5168\u4F53\uFF09",
        partialApplied: "\u524D\u56DE\u306E\u53CD\u6620\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\uFF08\u30CE\u30FC\u30C81\u4EF6\uFF09",
        someFailed: "\u524D\u56DE\u306E\u53CD\u6620\u3067\u4E00\u90E8\u306E\u8A18\u4E8B\u3092\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
        failed: "\u524D\u56DE\u306E\u53CD\u6620\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
        applying: "\u524D\u56DE\u306E\u53CD\u6620\u3092\u51E6\u7406\u3057\u3066\u3044\u307E\u3059",
        unconfirmed: "\u524D\u56DE\u306E\u53CD\u6620\u7D50\u679C\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
        retry: "\u4ECA\u56DE\u306F\u65B0\u305F\u306B\u9001\u4FE1\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u5909\u66F4\u3092\u53CD\u6620\u3059\u308B\u306B\u306F\u3001\u3082\u3046\u4E00\u5EA6\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
        wait: "\u4ECA\u56DE\u306F\u65B0\u305F\u306B\u9001\u4FE1\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u3057\u3070\u3089\u304F\u5F85\u3063\u3066\u304B\u3089\u3001\u3082\u3046\u4E00\u5EA6\u53CD\u6620\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
      },
      counts: {
        succeeded: (count) => `\u6210\u529F${count}\u4EF6`,
        failed: (count) => `\u5931\u6557${count}\u4EF6`
      },
      failed: "\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
      applying: "Nekote Blog\u3067\u53CD\u6620\u3057\u3066\u3044\u307E\u3059",
      unconfirmed: "\u53CD\u6620\u7D50\u679C\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
      applyingDetail: "\u9001\u4FE1\u306F\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002\u6B21\u306B\u53CD\u6620\u3092\u5B9F\u884C\u3059\u308B\u3068\u3001\u307E\u305A\u4ECA\u56DE\u306E\u51E6\u7406\u72B6\u6CC1\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",
      stopped: "\u53CD\u6620\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F",
      uploadStopped: "\u30D5\u30A1\u30A4\u30EB\u306E\u9001\u4FE1\u304C\u9014\u4E2D\u3067\u6B62\u307E\u308A\u307E\u3057\u305F",
      uploadProgress: (uploaded, total) => `${total}\u4EF6\u4E2D${uploaded}\u4EF6\u306F\u9001\u4FE1\u6E08\u307F\u3067\u3059\u3002\u3082\u3046\u4E00\u5EA6\u53CD\u6620\u3059\u308B\u3068\u3001\u6B8B\u308A\u306E\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u9001\u308A\u307E\u3059\u3002`,
      unchanged: "\u516C\u958B\u4E2D\u306E\u8A18\u4E8B\u306F\u5909\u308F\u3063\u3066\u3044\u307E\u305B\u3093\u3002"
    },
    modeMismatch: `\u53CD\u6620\u3059\u308B\u7BC4\u56F2\u3092\u78BA\u8A8D\u3067\u304D\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u30CE\u30FC\u30C8\u672C\u6587\u3084\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u306E\u9001\u4FE1\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002\u30D7\u30E9\u30B0\u30A4\u30F3\u3092\u66F4\u65B0\u3059\u308B\u304B\u3001\u300C${publishAll}\u300D\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002`,
    pushInProgress: "Nekote Blog: \u524D\u56DE\u306E\u53CD\u6620\u3092\u51E6\u7406\u3057\u3066\u3044\u307E\u3059\u3002\u5C11\u3057\u5F85\u3063\u3066\u304B\u3089\u3082\u3046\u4E00\u5EA6\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    unexpectedError: "Nekote Blog: \u4E88\u671F\u3057\u306A\u3044\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002"
  },
  push: {
    begin: "\u53CD\u6620\u306E\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",
    upload: "\u30D5\u30A1\u30A4\u30EB\u3092\u9001\u4FE1\u3057\u3066\u3044\u307E\u3059\u2026",
    finalize: "\u9001\u4FE1\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",
    apply: "\u30D6\u30ED\u30B0\u3078\u53CD\u6620\u3057\u3066\u3044\u307E\u3059\u2026",
    retrying: "\u3057\u3070\u3089\u304F\u5F85\u3063\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u307E\u3059\u2026"
  },
  scan: {
    tooManyMarkdown: (count, limit) => `\u516C\u958B\u5BFE\u8C61\u306E\u30CE\u30FC\u30C8\u304C${count}\u4EF6\u3042\u308A\u3001\u4E0A\u9650\u306E${limit}\u4EF6\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002`,
    markdownTooLarge: (limit, path) => `\u30CE\u30FC\u30C8\u306E\u30B5\u30A4\u30BA\u304C\u4E0A\u9650\uFF08${limit}\uFF09\u3092\u8D85\u3048\u3066\u3044\u307E\u3059: ${path}`,
    tooManyAssets: (count, limit) => `\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u304C${count}\u4EF6\u3042\u308A\u3001\u4E0A\u9650\u306E${limit}\u4EF6\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002`,
    assetTooLarge: (limit, path) => `\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u306E\u30B5\u30A4\u30BA\u304C\u4E0A\u9650\uFF08${limit}\uFF09\u3092\u8D85\u3048\u3066\u3044\u307E\u3059: ${path}`,
    caseCollision: (first, second) => `\u5927\u6587\u5B57\u5C0F\u6587\u5B57\u3060\u3051\u304C\u9055\u3046\u30D1\u30B9\u306F\u540C\u6642\u306B\u6271\u3048\u307E\u305B\u3093\u3002\u3069\u3061\u3089\u304B\u306E\u540D\u524D\u3092\u5909\u3048\u3066\u304F\u3060\u3055\u3044: ${first} / ${second}`,
    normalizationCollision: (first, second) => `\u540C\u3058\u540D\u524D\u3068\u3057\u3066\u6271\u308F\u308C\u308B\u30D5\u30A1\u30A4\u30EB\u304C2\u3064\u3042\u308A\u307E\u3059\u3002\u3069\u3061\u3089\u304B\u306E\u540D\u524D\u3092\u5909\u66F4\u3057\u3066\u304F\u3060\u3055\u3044: ${first} / ${second}`,
    unsupportedPathCharacters: (path) => `\u30D1\u30B9\u306B\u4F7F\u3048\u306A\u3044\u6587\u5B57\u304C\u542B\u307E\u308C\u3066\u3044\u307E\u3059: ${path}`,
    notPublishTarget: (path) => `\u3053\u306E\u30CE\u30FC\u30C8\u306F\u516C\u958B\u5BFE\u8C61\u3067\u306F\u3042\u308A\u307E\u305B\u3093: ${path}`,
    unreadable: (path) => `\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30AF\u30E9\u30A6\u30C9\u540C\u671F\u304C\u7D42\u308F\u3063\u3066\u3044\u306A\u3044\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u3059\u3079\u3066\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u7AEF\u672B\u3078\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u3066\u304B\u3089\u3001\u3082\u3046\u4E00\u5EA6\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5BFE\u8C61: ${path}`,
    vaultChanged: "\u53CD\u6620\u306E\u9014\u4E2D\u3067vault\u306E\u5185\u5BB9\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u540C\u3058\u64CD\u4F5C\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  normalize: {
    nestedCallout: "\u5165\u308C\u5B50\u306E\u30B3\u30FC\u30EB\u30A2\u30A6\u30C8\u306F\u901A\u5E38\u306E\u5F15\u7528\u306B\u5909\u63DB\u3057\u307E\u3057\u305F\u3002",
    unsupportedCalloutType: (identifier) => `\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u7A2E\u985E\u306E\u30B3\u30FC\u30EB\u30A2\u30A6\u30C8\u300C${identifier}\u300D\u306F\u300Cnote\u300D\u306B\u5909\u63DB\u3057\u307E\u3057\u305F\u3002`,
    noteEmbed: "\u30CE\u30FC\u30C8\u306E\u57CB\u3081\u8FBC\u307F\u306F\u5C55\u958B\u305B\u305A\u3001\u30EA\u30F3\u30AF\u306B\u3057\u307E\u3057\u305F\u3002",
    unresolvedLink: (linkpath) => `\u30EA\u30F3\u30AF\u5148\u304C\u898B\u3064\u304B\u3089\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u6587\u5B57\u3060\u3051\u3092\u6B8B\u3057\u307E\u3057\u305F: ${linkpath}`,
    unresolvedHeading: (heading) => `\u6307\u5B9A\u3055\u308C\u305F\u898B\u51FA\u3057\u3078\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u6210\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F: ${heading}`,
    unusablePathCharacters: (path) => `\u30D1\u30B9\u306B\u4F7F\u3048\u306A\u3044\u6587\u5B57\u304C\u542B\u307E\u308C\u3066\u3044\u308B\u305F\u3081\u3001\u3053\u306E\u53C2\u7167\u3092\u9664\u5916\u3057\u307E\u3057\u305F: ${path}`,
    blockReferenceTextOnly: "\u540C\u3058\u30CE\u30FC\u30C8\u5185\u306E\u30D6\u30ED\u30C3\u30AF\u53C2\u7167\u306F\u30EA\u30F3\u30AF\u306B\u3067\u304D\u306A\u3044\u305F\u3081\u3001\u6587\u5B57\u3060\u3051\u3092\u6B8B\u3057\u307E\u3057\u305F\u3002",
    blockReferenceToTop: "\u30CE\u30FC\u30C8\u540D\u3092\u6307\u5B9A\u3057\u305F\u30D6\u30ED\u30C3\u30AF\u53C2\u7167\u306F\u3001\u8A18\u4E8B\u306E\u5148\u982D\u3078\u306E\u30EA\u30F3\u30AF\u306B\u5909\u63DB\u3057\u307E\u3057\u305F\u3002",
    unpublishedNoteLink: (path) => `\u516C\u958B\u5BFE\u8C61\u5916\u306E\u30CE\u30FC\u30C8\u3078\u306E\u30EA\u30F3\u30AF\u306F\u6587\u5B57\u3060\u3051\u3092\u6B8B\u3057\u307E\u3057\u305F: ${path}`,
    svgTextOnly: (path) => `SVG\u306F\u516C\u958B\u3067\u304D\u306A\u3044\u305F\u3081\u3001\u30EA\u30F3\u30AF\u3084\u57CB\u3081\u8FBC\u307F\u3092\u5916\u3057\u3066\u6587\u5B57\u3060\u3051\u3092\u6B8B\u3057\u307E\u3057\u305F: ${path}`,
    unsupportedFormatTextOnly: (path) => `\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5F62\u5F0F\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u3001\u30EA\u30F3\u30AF\u3084\u57CB\u3081\u8FBC\u307F\u3092\u5916\u3057\u3066\u6587\u5B57\u3060\u3051\u3092\u6B8B\u3057\u307E\u3057\u305F: ${path}`,
    ignoredOption: (option) => `\u30EA\u30F3\u30AF\u306E\u300C#\u300D\u4EE5\u964D\u306E\u6307\u5B9A\u306FNekote Blog\u3067\u306F\u8868\u305B\u306A\u3044\u305F\u3081\u7121\u8996\u3057\u307E\u3057\u305F: ${option}`,
    imageSizeIgnored: "\u753B\u50CF\u306E\u30B5\u30A4\u30BA\u6307\u5B9A\u306F\u7121\u8996\u3057\u307E\u3057\u305F\u3002",
    outsideVault: (text) => `vault\u306E\u5916\u3092\u6307\u3059\u53C2\u7167\u306F\u53D6\u308A\u8FBC\u3081\u307E\u305B\u3093: ${text}`,
    referencedFileNotFound: (path) => `\u672C\u6587\u304C\u53C2\u7167\u3059\u308B\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093: ${path}`,
    svgDropped: (path) => `SVG\u306F\u516C\u958B\u3067\u304D\u306A\u3044\u305F\u3081\u3001\u3053\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u53D6\u308A\u8FBC\u307F\u307E\u305B\u3093\u3067\u3057\u305F: ${path}`,
    tooManyAssets: (limit) => `\u672C\u6587\u304C\u53C2\u7167\u3059\u308B\u30D5\u30A1\u30A4\u30EB\u304C${limit}\u4EF6\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u3092\u6E1B\u3089\u3057\u3066\u304F\u3060\u3055\u3044\u3002`,
    assetLimitReached: "\u53C2\u7167\u30D5\u30A1\u30A4\u30EB\u306E\u6570\u304C\u4E0A\u9650\u306B\u9054\u3057\u305F\u305F\u3081\u3001Front Matter\u3067\u6307\u5B9A\u3057\u305F\u753B\u50CF\u306E\u3046\u3061\u4E0A\u9650\u3092\u8D85\u3048\u305F\u3082\u306E\u3092\u9664\u5916\u3057\u307E\u3057\u305F\u3002",
    frontmatterImageUnusableUrl: (key) => `Front Matter\u306E${key}\u306B\u306F\u76F8\u5BFE\u30D1\u30B9\u304Bhttps\u306EURL\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4ECA\u56DE\u306F\u3053\u306E\u753B\u50CF\u3092\u53CD\u6620\u5BFE\u8C61\u304B\u3089\u5916\u3057\u307E\u3057\u305F\u3002`,
    frontmatterImageUnresolved: (key, value) => `Front Matter\u306E${key}\u3067\u6307\u5B9A\u3055\u308C\u305F\u753B\u50CF\u306E\u5834\u6240\u3092\u7279\u5B9A\u3067\u304D\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u3053\u306E\u753B\u50CF\u3092\u53CD\u6620\u5BFE\u8C61\u304B\u3089\u5916\u3057\u307E\u3057\u305F: ${value}`,
    frontmatterImageNotRaster: (key, value) => `Front Matter\u306E${key}\u306B\u306FPNG\u30FBJPG\u30FBJPEG\u30FBGIF\u30FBWebP\u30FBAVIF\u306E\u753B\u50CF\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4ECA\u56DE\u306F\u3053\u306E\u753B\u50CF\u3092\u53CD\u6620\u5BFE\u8C61\u304B\u3089\u5916\u3057\u307E\u3057\u305F: ${value}`,
    frontmatterImageNotFound: (key, path) => `Front Matter\u306E${key}\u3067\u6307\u5B9A\u3055\u308C\u305F\u753B\u50CF\u304C\u898B\u3064\u304B\u3089\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u3053\u306E\u753B\u50CF\u3092\u53CD\u6620\u5BFE\u8C61\u304B\u3089\u5916\u3057\u307E\u3057\u305F: ${path}`,
    frontmatterUnreadable: "Front Matter\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
  },
  frontmatter: {
    missingClosingDelimiter: "Front Matter\u3092\u9589\u3058\u308B\u533A\u5207\u308A\uFF08---\uFF09\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
    mustBeString: (key) => `Front Matter\u306E${key}\u306F\u6587\u5B57\u5217\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002`,
    invalidYaml: "Front Matter\u306EYAML\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    mustBeMapping: "Front Matter\u306F\u30AD\u30FC\u3068\u5024\u306E\u4E26\u3073\u3067\u66F8\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
    draftMustBeBoolean: "Front Matter\u306Edraft\u306Ftrue\u304Bfalse\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  api: {
    unreadableResponse: "\u30B5\u30FC\u30D0\u30FC\u306E\u5FDC\u7B54\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    emptyResponse: "\u30B5\u30FC\u30D0\u30FC\u306E\u5FDC\u7B54\u304C\u7A7A\u3067\u3057\u305F\u3002",
    unsupportedVersion: "\u3053\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u306B\u306F\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u30D7\u30E9\u30B0\u30A4\u30F3\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    unauthorized: "\u63A5\u7D9A\u304C\u7121\u52B9\u3067\u3059\u3002Obsidian\u306E\u8A2D\u5B9A\u753B\u9762\u304B\u3089\u63A5\u7D9A\u3057\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    unreachable: "\u30B5\u30FC\u30D0\u30FC\u3078\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u72B6\u6CC1\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    httpError: (status) => `\u30B5\u30FC\u30D0\u30FC\u304B\u3089\u30A8\u30E9\u30FC\u304C\u8FD4\u308A\u307E\u3057\u305F\uFF08HTTP ${status}\uFF09\u3002`
  },
  connection: {
    unreachable: "\u30B5\u30FC\u30D0\u30FC\u3078\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
  },
  vault: {
    unreadableFile: (path) => `\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F: ${path}`
  },
  confirmModal: {
    cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB"
  },
  reportModal: {
    errors: "\u53CD\u6620\u6642\u306E\u30A8\u30E9\u30FC",
    noteErrors: "\u30CE\u30FC\u30C8\u5185\u306E\u30A8\u30E9\u30FC",
    warnings: "\u304A\u77E5\u3089\u305B",
    conversions: (count) => `${count}\u4EF6\u306E\u8A18\u4E8B\u306B\u5909\u63DB\u6642\u306E\u304A\u77E5\u3089\u305B\u304C\u3042\u308A\u307E\u3059\u3002`,
    article: (title, count) => `${title}\uFF08${count}\u4EF6\uFF09`
  },
  imageModal: {
    importItem: "\u753B\u50CF\u30D5\u30A1\u30A4\u30EB\u3092\u53D6\u308A\u8FBC\u3080\u2026",
    unsupportedFormat: "Nekote Blog: \u5BFE\u5FDC\u5F62\u5F0F\u306FPNG\u30FBJPG\u30FBJPEG\u30FBGIF\u30FBWebP\u30FBAVIF\u3067\u3059\u3002",
    importFailed: "Nekote Blog: \u753B\u50CF\u3092\u53D6\u308A\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    thumbnail: {
      placeholder: "\u30B5\u30E0\u30CD\u30A4\u30EB\u306B\u3059\u308B\u753B\u50CF\u3092\u9078\u3076\u2026",
      applied: "Nekote Blog: \u30B5\u30E0\u30CD\u30A4\u30EB\u3092\u8A2D\u5B9A\u3057\u307E\u3057\u305F\u3002",
      failed: "Nekote Blog: \u30B5\u30E0\u30CD\u30A4\u30EB\u3092\u8A2D\u5B9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
    },
    cover: {
      placeholder: "\u30AB\u30D0\u30FC\u753B\u50CF\u3092\u9078\u3076\u2026",
      applied: "Nekote Blog: \u30AB\u30D0\u30FC\u753B\u50CF\u3092\u8A2D\u5B9A\u3057\u307E\u3057\u305F\u3002",
      failed: "Nekote Blog: \u30AB\u30D0\u30FC\u753B\u50CF\u3092\u8A2D\u5B9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
    }
  },
  list: {
    andMore: (count) => `\u307B\u304B${count}\u4EF6`
  }
};

// src/i18n/index.ts
var LOCALES = { en, ja };
var languageSource = () => "en";
function setLanguageSource(source) {
  languageSource = source;
}
function resolveLocale(language) {
  const normalized = language.toLowerCase().replace(/_/g, "-");
  if (isLocaleCode(normalized)) return normalized;
  const primary = normalized.split("-")[0] ?? "";
  return isLocaleCode(primary) ? primary : "en";
}
function getLocaleCode() {
  return resolveLocale(languageSource());
}
function getTranslations() {
  return LOCALES[getLocaleCode()];
}
function isLocaleCode(value) {
  return value === "en" || value === "ja";
}

// src/protocol/errors.ts
var API_ERROR_STATUS = {
  invalid_request: 400,
  invalid_manifest: 400,
  hash_mismatch: 400,
  size_mismatch: 400,
  unsupported_asset_format: 400,
  blobs_incomplete: 400,
  partial_push_not_allowed: 400,
  unauthorized: 401,
  blog_forbidden: 403,
  vault_in_use: 403,
  push_not_found: 404,
  revision_conflict: 409,
  push_in_progress: 409,
  sync_run_active: 409,
  source_switch_pending: 409,
  blog_deleting: 409,
  not_confirmed: 409,
  manifest_too_large: 413,
  payload_too_large: 413,
  push_quota_exceeded: 413,
  protocol_version_unsupported: 426,
  rate_limited: 429,
  daily_quota_exceeded: 429,
  internal_error: 500
};
function isApiErrorCode(value) {
  return typeof value === "string" && Object.hasOwn(API_ERROR_STATUS, value);
}
var NekoteApiError = class extends Error {
  code;
  status;
  details;
  /** 429・202で返る推奨待ち時間（秒）。無ければundefined */
  retryAfterSeconds;
  constructor(options) {
    super(options.message);
    this.name = "NekoteApiError";
    this.code = options.code;
    this.status = options.status;
    this.details = options.details;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
  /** 端末トークンが無効。再接続へ誘導する（公開中の記事は維持される） */
  get isUnauthorized() {
    return this.code === "unauthorized";
  }
  /** プラグインが古い。更新導線を出す */
  get isProtocolUnsupported() {
    return this.code === "protocol_version_unsupported";
  }
  /** そのまま同じ操作を再試行してよいもの */
  get isRetryable() {
    return this.code === "rate_limited" || this.code === "sync_run_active" || this.code === "internal_error" || this.status === 0 || this.status >= 500;
  }
};
function networkError(message) {
  return new NekoteApiError({ code: null, status: 0, message });
}
function parseApiErrorBody(body) {
  const empty = { code: null, message: null, details: void 0 };
  if (typeof body !== "object" || body === null) return empty;
  const error = body.error;
  if (typeof error !== "object" || error === null) return empty;
  const { code, message, details } = error;
  return {
    code: isApiErrorCode(code) ? code : null,
    message: typeof message === "string" && message !== "" ? message : null,
    details: typeof details === "object" && details !== null && !Array.isArray(details) ? details : void 0
  };
}

// src/protocol/limits.ts
var PROTOCOL_MAJOR = 1;
var DEVICE_POLL_MIN_INTERVAL_SECONDS = 1;
var DEVICE_POLL_SLOW_DOWN_STEP_SECONDS = 5;
var DEVICE_POLL_MAX_INTERVAL_SECONDS = 60;
var MAX_MARKDOWN_FILE_BYTES = 1 * 1024 * 1024;
var MAX_IMAGE_FILE_BYTES = 10 * 1024 * 1024;
var MAX_OTHER_ASSET_FILE_BYTES = 20 * 1024 * 1024;
var MAX_MANIFEST_MARKDOWN_ENTRIES = 1e4;
var MAX_MANIFEST_ASSET_ENTRIES = 2e4;
var MAX_ARTICLE_ASSET_PATHS = 100;
var CONFIRM_SCAN_MARKDOWN_COUNT = 500;
var CONFIRM_SCAN_MARKDOWN_BYTES = 50 * 1024 * 1024;
var CONFIRM_SCAN_ASSET_COUNT = 200;
var CONFIRM_SCAN_ASSET_BYTES = 200 * 1024 * 1024;

// src/protocol/version.ts
function isSupportedProtocolMajor(value) {
  return value === PROTOCOL_MAJOR;
}

// src/api/client.ts
var NekoteApiClient = class {
  options;
  constructor(options) {
    this.options = options;
  }
  // --- 端末認可（未認証） ---------------------------------------------------
  async startDeviceAuthorization(input) {
    return this.requestJson({
      method: "POST",
      path: "/device-authorizations",
      auth: "none",
      json: {
        protocolVersion: PROTOCOL_MAJOR,
        deviceName: input.deviceName,
        codeChallenge: input.codeChallenge,
        codeChallengeMethod: "S256"
      }
    });
  }
  /**
   * 承認状態のpoll。**未承認・拒否・期限切れは200のstatusで返る**ので、
   * ここで例外にするのは通信・形式の失敗だけ。
   */
  async pollDeviceToken(input) {
    const response = await this.requestJson({
      method: "POST",
      path: "/device-authorizations/token",
      auth: "none",
      json: {
        protocolVersion: PROTOCOL_MAJOR,
        deviceCode: input.deviceCode,
        codeVerifier: input.codeVerifier
      }
    });
    const status = response.status;
    if (status !== "pending" && status !== "slow_down" && status !== "denied" && status !== "expired" && status !== "approved") {
      throw networkError(getTranslations().api.unreadableResponse);
    }
    return response;
  }
  // --- 接続情報 -------------------------------------------------------------
  async getConnection() {
    const response = await this.requestJson({
      method: "GET",
      path: "/connection",
      auth: "bearer"
    });
    this.assertProtocolMajor(response.protocolVersion);
    return response;
  }
  /** 現在の端末credentialをサーバー側で失効させる。失効済みでも204（冪等） */
  async revokeDevice() {
    await this.request({ method: "DELETE", path: "/connection/device", auth: "bearer" });
  }
  // --- Push世代 -------------------------------------------------------------
  async beginPush(manifest) {
    const response = await this.requestJson({
      method: "POST",
      path: "/pushes",
      auth: "bearer",
      json: manifest
    });
    this.assertProtocolMajor(response.protocolVersion);
    return response;
  }
  async confirmPush(input) {
    return this.requestJson({
      method: "POST",
      path: `/pushes/${encodeURIComponent(input.pushId)}/confirm`,
      auth: "bearer",
      json: { protocolVersion: PROTOCOL_MAJOR, manifestHash: input.manifestHash }
    });
  }
  /**
   * 原本1件をstageする。bodyはバイト列そのもの（Content-Typeは判定に使われない）。
   *
   * 最大20MiBのArrayBufferを`requestUrl()`で送れるかはモバイル実機で未確認
   * （`docs/on-device-checks.md`）。厳しければ上限を下げるのではなくchunk uploadを足す。
   */
  async uploadBlob(input) {
    return this.requestJson({
      method: "PUT",
      path: `/pushes/${encodeURIComponent(input.pushId)}/blobs/${encodeURIComponent(input.sha256)}`,
      auth: "bearer",
      body: input.bytes,
      contentType: "application/octet-stream"
    });
  }
  /**
   * 完備確認とQueue投入。**202は失敗ではない**（完備確認の継続中）。
   * 呼び出し側は`verification.retryAfter`のあと同じpushIdで進捗を確認する。
   */
  async finalizePush(input) {
    const response = await this.requestJson({
      method: "POST",
      path: `/pushes/${encodeURIComponent(input.pushId)}/finalize`,
      auth: "bearer",
      json: {
        protocolVersion: PROTOCOL_MAJOR,
        manifestHash: input.manifestHash,
        baseRevision: input.baseRevision
      }
    });
    if (response?.state === "enqueued") return response;
    if (response?.state !== "verifying" || !hasRetryInterval(response.verification)) {
      throw networkError(getTranslations().api.unreadableResponse);
    }
    return response;
  }
  async getPushStatus(pushId) {
    const response = await this.requestJson({
      method: "GET",
      path: `/pushes/${encodeURIComponent(pushId)}`,
      auth: "bearer"
    });
    if (typeof response?.state !== "string" || response.state.length === 0 || response.state === "verifying" && !hasRetryInterval(response.verification)) {
      throw networkError(getTranslations().api.unreadableResponse);
    }
    return response;
  }
  async getAppliedManifest() {
    const response = await this.requestJson({
      method: "GET",
      path: "/manifest",
      auth: "bearer"
    });
    this.assertProtocolMajor(response.protocolVersion);
    return response;
  }
  // --- 内部 -----------------------------------------------------------------
  assertProtocolMajor(value) {
    if (isSupportedProtocolMajor(value)) return;
    throw new NekoteApiError({
      code: "protocol_version_unsupported",
      status: 426,
      message: getTranslations().api.unsupportedVersion
    });
  }
  async requestJson(input) {
    const response = await this.request(input);
    if (response.text === "") {
      throw networkError(getTranslations().api.emptyResponse);
    }
    try {
      return JSON.parse(response.text);
    } catch {
      throw networkError(getTranslations().api.unreadableResponse);
    }
  }
  async request(input) {
    const headers = {
      Accept: "application/json",
      "X-Nekote-UI-Locale": getLocaleCode()
    };
    if (input.auth === "bearer") {
      const token = this.options.getToken();
      if (token === null || token === "") {
        throw new NekoteApiError({
          code: "unauthorized",
          status: 401,
          message: getTranslations().api.unauthorized
        });
      }
      headers.Authorization = `Bearer ${token}`;
    }
    const request = {
      url: `${this.options.getBaseUrl()}${input.path}`,
      method: input.method,
      headers
    };
    if (input.json !== void 0) {
      request.contentType = "application/json";
      request.body = JSON.stringify(input.json);
    } else if (input.body !== void 0) {
      request.contentType = input.contentType ?? "application/octet-stream";
      request.body = input.body;
    }
    let response;
    try {
      response = await this.options.fetch(request);
    } catch {
      throw networkError(getTranslations().api.unreachable);
    }
    if (response.status >= 400) throw toApiError(response);
    return response;
  }
};
function hasRetryInterval(progress) {
  return !!progress && Number.isSafeInteger(progress.retryAfter) && progress.retryAfter > 0;
}
function toApiError(response) {
  let body = null;
  try {
    body = response.text === "" ? null : JSON.parse(response.text);
  } catch {
  }
  const parsed = parseApiErrorBody(body);
  const retryAfter = Number.parseInt(headerValue(response.headers, "Retry-After") ?? "", 10);
  return new NekoteApiError({
    code: parsed.code,
    status: response.status,
    message: parsed.message ?? getTranslations().api.httpError(response.status),
    details: parsed.details,
    retryAfterSeconds: Number.isFinite(retryAfter) && retryAfter >= 0 ? retryAfter : void 0
  });
}

// src/api/endpoints.ts
var API_BASE_URLS = {
  production: "https://api.nekote.blog/v1/obsidian",
  staging: "https://staging-api.nekote.blog/v1/obsidian"
};
var DASHBOARD_URLS = {
  production: "https://dash.nekote.blog/obsidian",
  staging: "https://staging.nekote.blog/obsidian"
};
var DEFAULT_API_ENVIRONMENT = "production";
function isApiEnvironment(value) {
  return value === "production" || value === "staging";
}
function apiBaseUrl(environment) {
  return API_BASE_URLS[environment];
}
function dashboardUrl(environment) {
  return DASHBOARD_URLS[environment];
}

// src/crypto/hash.ts
async function sha256(bytes) {
  return crypto.subtle.digest("SHA-256", bytes);
}
async function sha256Hex(bytes) {
  return toHex(await sha256(bytes));
}
function toHex(buffer) {
  let hex = "";
  for (const byte of new Uint8Array(buffer)) {
    hex += byte.toString(16).padStart(2, "0");
  }
  return hex;
}
function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function randomBase64Url(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes.buffer);
}

// src/auth/pkce.ts
function createCodeVerifier() {
  return randomBase64Url(32);
}
async function createCodeChallenge(codeVerifier) {
  return toBase64Url(await sha256(new TextEncoder().encode(codeVerifier)));
}

// src/auth/device-authorization.ts
async function runDeviceAuthorization(deps, input) {
  const { client, secrets, now, sleep } = deps;
  const codeVerifier = createCodeVerifier();
  const codeChallenge = await createCodeChallenge(codeVerifier);
  try {
    const authorization = await client.startDeviceAuthorization({
      deviceName: input.deviceName,
      codeChallenge
    });
    if (input.signal.aborted) return { status: "cancelled" };
    secrets.setPendingAuthorization({ codeVerifier, deviceCode: authorization.deviceCode });
    const expiresAt = now() + authorization.expiresIn * 1e3;
    input.onPrompt({
      userCode: authorization.userCode,
      verificationUri: authorization.verificationUri,
      verificationUriComplete: authorization.verificationUriComplete,
      expiresAt
    });
    let intervalSeconds = clampInterval(authorization.interval);
    for (; ; ) {
      await sleep(intervalSeconds * 1e3, input.signal);
      if (input.signal.aborted) return { status: "cancelled" };
      if (now() >= expiresAt) return { status: "expired" };
      const response = await client.pollDeviceToken({
        deviceCode: authorization.deviceCode,
        codeVerifier
      });
      switch (response.status) {
        case "approved":
          return {
            status: "approved",
            token: response.token,
            blog: response.blog,
            device: response.device
          };
        case "denied":
          return { status: "denied" };
        case "expired":
          return { status: "expired" };
        case "slow_down":
          intervalSeconds = clampInterval(
            Math.max(response.interval, intervalSeconds + DEVICE_POLL_SLOW_DOWN_STEP_SECONDS)
          );
          break;
        case "pending":
          intervalSeconds = clampInterval(response.interval);
          break;
      }
    }
  } finally {
    secrets.clearPendingAuthorization();
  }
}
function clampInterval(seconds) {
  if (typeof seconds !== "number" || !Number.isFinite(seconds)) {
    return DEVICE_POLL_MIN_INTERVAL_SECONDS;
  }
  return Math.min(
    DEVICE_POLL_MAX_INTERVAL_SECONDS,
    Math.max(DEVICE_POLL_MIN_INTERVAL_SECONDS, Math.floor(seconds))
  );
}
function createSleep() {
  return (milliseconds, signal) => new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, milliseconds);
    function onAbort() {
      window.clearTimeout(timer);
      resolve();
    }
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

// src/connection/connection-service.ts
var ConnectionService = class {
  deps;
  constructor(deps) {
    this.deps = deps;
  }
  isConnected() {
    return this.deps.secrets.getPushToken() !== null;
  }
  /**
   * 端末認可を実行し、承認されたらトークンを`secretStorage`へ、接続先の表示情報を
   * plugin dataへ保存する。承認以外の結果ではどちらも書かない。
   */
  async connect(input) {
    const authDeps = {
      client: this.deps.client,
      secrets: this.deps.secrets,
      now: this.deps.now,
      sleep: this.deps.sleep
    };
    const result = await runDeviceAuthorization(authDeps, input);
    if (result.status !== "approved") return result;
    this.deps.secrets.setPushToken(result.token);
    await this.deps.saveConnectionHint({ blog: result.blog, device: result.device });
    return result;
  }
  /** サーバーの接続状態。トークンが失効していれば401が投げられる */
  async fetchConnection() {
    const connection = await this.deps.client.getConnection();
    await this.deps.saveConnectionHint({
      blog: connection.blog,
      device: connection.device
    });
    return connection;
  }
  /**
   * この端末の接続を解除する。
   *
   * サーバー失効に成功しても失敗しても、ローカルの秘密は必ず消す（利用者の
   * 「解除した」という期待を裏切らないため）。ただし失効できなかった場合は、
   * トークンがサーバー側で有効なままであることを呼び出し側へ返す。
   */
  async disconnect() {
    let revokedOnServer = true;
    let reason = null;
    try {
      await this.deps.client.revokeDevice();
    } catch (error) {
      if (error instanceof NekoteApiError && error.isUnauthorized) {
        revokedOnServer = true;
      } else {
        revokedOnServer = false;
        reason = error instanceof NekoteApiError ? error.message : getTranslations().connection.unreachable;
      }
    }
    this.deps.secrets.clearPushToken();
    this.deps.secrets.clearPendingAuthorization();
    this.deps.secrets.clearPendingPushId();
    await this.deps.saveConnectionHint(null);
    return { revokedOnServer, reason };
  }
};

// src/content/frontmatter.ts
var FrontmatterError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "FrontmatterError";
  }
};
function findLineEnd(text, start) {
  const newline = text.indexOf("\n", start);
  if (newline === -1) return { value: text.slice(start), next: text.length };
  const end = newline > start && text[newline - 1] === "\r" ? newline - 1 : newline;
  return { value: text.slice(start, end), next: newline + 1 };
}
function splitNote(markdown) {
  const source = markdown.startsWith("\uFEFF") ? markdown.slice(1) : markdown;
  const firstLine = findLineEnd(source, 0);
  if (firstLine.value !== "---") return { head: "", yaml: null, body: source };
  let lineStart = firstLine.next;
  while (lineStart < source.length) {
    const line = findLineEnd(source, lineStart);
    if (line.value === "---") {
      return {
        head: source.slice(0, line.next),
        yaml: source.slice(firstLine.next, lineStart),
        body: source.slice(line.next)
      };
    }
    lineStart = line.next;
  }
  throw new FrontmatterError(getTranslations().frontmatter.missingClosingDelimiter);
}
var EMPTY_FRONTMATTER = {
  title: void 0,
  draft: false,
  slug: void 0,
  thumbnail: void 0,
  cover: void 0
};
function optionalString(data, key) {
  const value = data[key];
  if (value === void 0 || value === null) return void 0;
  if (typeof value !== "string") {
    throw new FrontmatterError(getTranslations().frontmatter.mustBeString(key));
  }
  const trimmed = value.trim();
  return trimmed === "" ? void 0 : trimmed;
}
function readFrontmatter(yaml, parseYaml2) {
  if (yaml === null || yaml.trim() === "") return { ...EMPTY_FRONTMATTER };
  const t = getTranslations().frontmatter;
  let parsed;
  try {
    parsed = parseYaml2(yaml);
  } catch {
    throw new FrontmatterError(t.invalidYaml);
  }
  if (parsed === null || parsed === void 0) return { ...EMPTY_FRONTMATTER };
  if (typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new FrontmatterError(t.mustBeMapping);
  }
  const data = parsed;
  if (data.draft !== void 0 && data.draft !== null && typeof data.draft !== "boolean") {
    throw new FrontmatterError(t.draftMustBeBoolean);
  }
  return {
    title: optionalString(data, "title"),
    draft: data.draft === true,
    slug: optionalString(data, "slug"),
    thumbnail: optionalString(data, "thumbnail"),
    cover: optionalString(data, "cover")
  };
}

// src/content/frontmatter-template.ts
var TEMPLATE_KEYS = [
  "draft",
  "date",
  "tags",
  "category",
  "slug",
  "description",
  "emoji",
  "thumbnail",
  "cover"
];
function templateValue(key, today) {
  if (key === "draft") return true;
  if (key === "date") return today;
  if (key === "tags") return [];
  return "";
}
function needsFrontmatterTemplate(frontmatter) {
  if (typeof frontmatter !== "object" || frontmatter === null || Array.isArray(frontmatter)) {
    return true;
  }
  const data = frontmatter;
  return TEMPLATE_KEYS.some((key) => !(key in data));
}
function applyFrontmatterTemplate(frontmatter, today) {
  let changed = false;
  for (const key of TEMPLATE_KEYS) {
    if (key in frontmatter) continue;
    frontmatter[key] = templateValue(key, today);
    changed = true;
  }
  return changed;
}
function localIsoDate(now) {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// src/settings/settings-tab.ts
var import_obsidian = require("obsidian");

// src/sync/manifest.ts
function sortManifestEntries(entries) {
  return [...entries].sort(
    (left, right) => left.path < right.path ? -1 : left.path > right.path ? 1 : 0
  );
}
function findCaseCollision(entries) {
  const seen = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const key = entry.path.toLowerCase();
    const first = seen.get(key);
    if (first !== void 0) return { first, second: entry.path };
    seen.set(key, entry.path);
  }
  return null;
}
function canonicalManifestJson(contentRoot, entries) {
  const items = entries.map((entry) => {
    const parts = [
      `"path":${JSON.stringify(entry.path)}`,
      `"kind":${JSON.stringify(entry.kind)}`,
      `"sha256":${JSON.stringify(entry.sha256)}`,
      `"bytes":${entry.bytes}`
    ];
    if (entry.assetPaths !== void 0 && entry.assetPaths.length > 0) {
      parts.push(`"assetPaths":${JSON.stringify(entry.assetPaths)}`);
    }
    if (entry.linkedArticlePaths !== void 0 && entry.linkedArticlePaths.length > 0) {
      parts.push(`"linkedArticlePaths":${JSON.stringify(entry.linkedArticlePaths)}`);
    }
    return `{${parts.join(",")}}`;
  });
  return `{"contentRoot":${JSON.stringify(contentRoot)},"entries":[${items.join(",")}]}`;
}
function manifestHash(contentRoot, entries) {
  return sha256Hex(new TextEncoder().encode(canonicalManifestJson(contentRoot, entries)));
}
function buildSyncManifest(input) {
  return {
    protocolVersion: PROTOCOL_MAJOR,
    vaultId: input.vaultId,
    contentRoot: input.contentRoot,
    baseRevision: input.baseRevision,
    mode: input.mode,
    entries: [...input.entries]
  };
}
function diffAgainstApplied(entries, applied) {
  const appliedByPath = new Map(applied.map((entry) => [entry.path, entry.sha256]));
  const diff = { added: [], updated: [], deleted: [] };
  for (const entry of entries) {
    if (entry.kind !== "markdown") continue;
    const previous = appliedByPath.get(entry.path);
    if (previous === void 0) diff.added.push(entry.path);
    else if (previous !== entry.sha256) diff.updated.push(entry.path);
  }
  const currentPaths = new Set(entries.map((entry) => entry.path));
  for (const entry of applied) {
    if (!currentPaths.has(entry.path)) diff.deleted.push(entry.path);
  }
  return diff;
}

// src/sync/push.ts
var PushModeMismatchError = class extends Error {
  constructor() {
    super(getTranslations().publish.modeMismatch);
    this.name = "PushModeMismatchError";
  }
};
var PushUploadError = class extends Error {
  uploaded;
  total;
  constructor(cause, uploaded, total) {
    super(cause instanceof Error ? cause.message : String(cause), { cause });
    this.name = "PushUploadError";
    this.uploaded = uploaded;
    this.total = total;
  }
};
var POLL_MIN_INTERVAL_MS = 3e3;
var POLL_MAX_INTERVAL_MS = 15e3;
var POLL_TIMEOUT_MS = 10 * 60 * 1e3;
var FINALIZE_RETRY_LIMIT = 5;
var FINALIZE_RETRY_INTERVAL_MS = 1e4;
var UPLOAD_RETRY_LIMIT = 5;
var UPLOAD_RETRY_INTERVAL_MS = 5e3;
var UPLOAD_CLAIM_RETRY_INTERVAL_MS = 15e3;
async function runPush(deps, input) {
  deps.report({ phase: "begin", message: getTranslations().push.begin });
  let begin = await deps.client.beginPush(input.manifest);
  assertSameMode(begin, input);
  deps.onPushStarted(begin);
  if (deps.signal.aborted) return { status: "cancelled" };
  if ((begin.confirmationRequired || input.requireConfirmation === true) && !await deps.confirm(begin)) {
    return { status: "cancelled" };
  }
  if (!await stageBlobs(deps, begin)) return { status: "cancelled" };
  try {
    return await finalizeAndWait(deps, begin, input.manifestHash);
  } catch (error) {
    if (!(error instanceof NekoteApiError) || error.code !== "blobs_incomplete") throw error;
    begin = await deps.client.beginPush(input.manifest);
    assertSameMode(begin, input);
    deps.onPushStarted(begin);
    if (deps.signal.aborted) return { status: "cancelled" };
    if (begin.preflight.confirmationReasons.includes("large_upload") && !await deps.confirm(begin)) {
      return { status: "cancelled" };
    }
    if (!await stageBlobs(deps, begin)) return { status: "cancelled" };
    return finalizeAndWait(deps, begin, input.manifestHash);
  }
}
function assertSameMode(begin, input) {
  if (begin.mode !== input.manifest.mode) throw new PushModeMismatchError();
}
async function stageBlobs(deps, begin) {
  await deps.client.confirmPush({ pushId: begin.pushId, manifestHash: begin.manifestHash });
  return uploadBlobs(deps, begin.pushId, begin.missingBlobs);
}
async function uploadBlobs(deps, pushId, missing) {
  for (const [index, blob] of missing.entries()) {
    if (deps.signal.aborted) return false;
    deps.report({
      phase: "upload",
      message: getTranslations().push.upload,
      done: index,
      total: missing.length
    });
    try {
      await uploadOne(deps, pushId, blob);
    } catch (error) {
      if (deps.signal.aborted) return false;
      throw new PushUploadError(error, index, missing.length);
    }
  }
  if (missing.length > 0) {
    deps.report({
      phase: "upload",
      message: getTranslations().push.upload,
      done: missing.length,
      total: missing.length
    });
  }
  return true;
}
async function uploadOne(deps, pushId, blob) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const bytes = await deps.loadBlob(blob.sha256);
      await deps.client.uploadBlob({ pushId, sha256: blob.sha256, bytes });
      return;
    } catch (error) {
      const waitMs = uploadRetryWaitMs(error);
      if (waitMs === null || attempt >= UPLOAD_RETRY_LIMIT || deps.signal.aborted) throw error;
      if (!await sleepUnlessAborted(deps, waitMs)) throw error;
    }
  }
}
function uploadRetryWaitMs(error) {
  if (!(error instanceof NekoteApiError)) return null;
  const isBlobsIncomplete = error.code === "blobs_incomplete";
  if (!isBlobsIncomplete && !error.isRetryable) return null;
  if (error.retryAfterSeconds !== void 0) return error.retryAfterSeconds * 1e3;
  return isBlobsIncomplete ? UPLOAD_CLAIM_RETRY_INTERVAL_MS : UPLOAD_RETRY_INTERVAL_MS;
}
async function finalizeAndWait(deps, { pushId, baseRevision }, manifestHash2, deadline = Date.now() + POLL_TIMEOUT_MS) {
  let retries = 0;
  for (; ; ) {
    if (deps.signal.aborted) return { status: "cancelled" };
    if (Date.now() > deadline) return { status: "applying" };
    deps.report({ phase: "finalize", message: getTranslations().push.finalize });
    let response;
    try {
      response = await deps.client.finalizePush({ pushId, manifestHash: manifestHash2, baseRevision });
    } catch (error) {
      if (deps.signal.aborted) return { status: "cancelled" };
      if (!(error instanceof NekoteApiError)) throw error;
      if (error.code === "push_not_found") return pollUntilApplied(deps, pushId);
      if (error.code === "blobs_incomplete" || error.code === "revision_conflict") throw error;
      const waitMs = (error.retryAfterSeconds ?? 0) * 1e3 || FINALIZE_RETRY_INTERVAL_MS;
      if (!error.isRetryable || retries >= FINALIZE_RETRY_LIMIT || Date.now() + waitMs > deadline) {
        return { status: "unconfirmed", error };
      }
      retries += 1;
      deps.report({ phase: "retry", message: getTranslations().push.retrying });
      if (!await sleepUnlessAborted(deps, waitMs)) return { status: "cancelled" };
      if (Date.now() > deadline) return { status: "unconfirmed", error };
      continue;
    }
    if (response.state === "enqueued") return pollUntilApplied(deps, pushId);
    const result = await waitForVerification(deps, pushId, response.verification, deadline);
    if (!("state" in result)) return result;
    if (result.state !== "verifying" && result.state !== "verified" && result.state !== "confirmed") {
      return pollUntilApplied(deps, pushId, deadline, result);
    }
  }
}
async function waitForVerification(deps, pushId, progress, deadline) {
  for (; ; ) {
    if (deps.signal.aborted) return { status: "cancelled" };
    const waitMs = progress.retryAfter * 1e3;
    if (Date.now() + waitMs > deadline) return { status: "applying" };
    deps.report({
      phase: "finalize",
      message: getTranslations().push.finalize,
      done: progress.verifiedEntryCount,
      total: progress.entryCount
    });
    if (!await sleepUnlessAborted(deps, waitMs)) return { status: "cancelled" };
    const result = await readStatus(deps, pushId, deadline);
    if (!("state" in result) || result.state !== "verifying" || !result.verification) return result;
    if (result.verification.cursor === progress.cursor) return result;
    progress = result.verification;
  }
}
function nextInterval(interval) {
  return Math.min(POLL_MAX_INTERVAL_MS, Math.round(interval * 1.5));
}
async function readStatus(deps, pushId, deadline) {
  let interval = POLL_MIN_INTERVAL_MS;
  while (!deps.signal.aborted) {
    try {
      const result = await deps.client.getPushStatus(pushId);
      return deps.signal.aborted ? { status: "cancelled" } : result;
    } catch (error) {
      if (deps.signal.aborted) return { status: "cancelled" };
      if (!(error instanceof NekoteApiError)) throw error;
      const remaining = deadline - Date.now();
      const retryAfter = (error.retryAfterSeconds ?? 0) * 1e3;
      if (!error.isRetryable || remaining <= 0 || retryAfter > remaining) {
        return { status: "unconfirmed", error };
      }
      deps.report({ phase: "retry", message: getTranslations().push.retrying });
      const waitMs = retryAfter || Math.min(interval, remaining);
      if (!await sleepUnlessAborted(deps, waitMs)) return { status: "cancelled" };
      interval = nextInterval(interval);
    }
  }
  return { status: "cancelled" };
}
async function pollUntilApplied(deps, pushId, deadline = Date.now() + POLL_TIMEOUT_MS, initial) {
  let interval = POLL_MIN_INTERVAL_MS;
  let result = initial ?? await readStatus(deps, pushId, deadline);
  for (; ; ) {
    if (!("state" in result)) return result;
    if (result.state === "succeeded") {
      const revision = result.targetRevision ?? result.appliedRevision;
      return { status: "applied", revision, result };
    }
    if (result.state === "failed" || result.state === "expired") {
      return { status: "failed", result };
    }
    const remaining = deadline - Date.now();
    if (remaining <= 0) return { status: "applying", result };
    deps.report({ phase: "apply", message: getTranslations().push.apply });
    if (!await sleepUnlessAborted(deps, Math.min(interval, remaining))) {
      return { status: "cancelled" };
    }
    interval = nextInterval(interval);
    result = await readStatus(deps, pushId, deadline);
  }
}
async function sleepUnlessAborted(deps, milliseconds) {
  await deps.sleep(milliseconds);
  return !deps.signal.aborted;
}
async function resumePush(deps, pushId) {
  const deadline = Date.now() + POLL_TIMEOUT_MS;
  let result = await readStatus(deps, pushId, deadline);
  if ("state" in result && result.state === "verifying" && result.verification) {
    result = await waitForVerification(deps, pushId, result.verification, deadline);
  }
  if (!("state" in result)) {
    if (result.status === "unconfirmed" && result.error.code === "push_not_found") return null;
    return result;
  }
  switch (result.state) {
    case "preflight":
    case "confirmed":
      return null;
    case "verifying":
    case "verified":
      try {
        return await finalizeAndWait(
          deps,
          { pushId, baseRevision: result.baseRevision },
          result.manifestHash,
          deadline
        );
      } catch (error) {
        if (error instanceof NekoteApiError && error.code === "blobs_incomplete") return null;
        throw error;
      }
    default:
      return pollUntilApplied(deps, pushId, deadline, result);
  }
}

// src/vault/paths.ts
var CONTROL_CHARACTER_PATTERN = /[\u0000-\u001F\u007F]/;
function isCanonicalSegment(segment) {
  return segment.length > 0 && segment !== "." && segment !== ".." && !segment.includes("\\") && !CONTROL_CHARACTER_PATTERN.test(segment);
}
function isCanonicalPath(path) {
  if (path.startsWith("/") || path.endsWith("/")) return false;
  if (path.normalize("NFC") !== path) return false;
  return path.split("/").every(isCanonicalSegment);
}
function isCanonicalContentRoot(path) {
  return path === "" || isCanonicalPath(path);
}
function normalizeVaultPath(path) {
  return path.normalize("NFC").replace(/^\/+/, "").replace(/\/+$/, "");
}
function toContentRootRelative(vaultPath, contentRoot) {
  if (contentRoot === "") return vaultPath;
  const prefix = `${contentRoot}/`;
  return vaultPath.startsWith(prefix) ? vaultPath.slice(prefix.length) : null;
}
var POST_DIRECTORY = "posts";
var PAGE_DIRECTORY = "pages";
function contentKindFromPath(articlePath) {
  const separator = articlePath.indexOf("/");
  if (separator === -1) return null;
  const directory = articlePath.slice(0, separator).toLowerCase();
  if (directory === POST_DIRECTORY) return "post";
  if (directory === PAGE_DIRECTORY) return "page";
  return null;
}
function isArticlePath(articlePath) {
  return isCanonicalPath(articlePath) && /\.md$/i.test(articlePath) && contentKindFromPath(articlePath) !== null;
}
function isPublishTargetVaultPath(vaultPath, contentRoot) {
  if (contentRoot === null) return false;
  const relative = toContentRootRelative(normalizeVaultPath(vaultPath), contentRoot);
  return relative !== null && isArticlePath(relative);
}
function directoryOf(path) {
  const slash = path.lastIndexOf("/");
  return slash === -1 ? "" : path.slice(0, slash);
}
function fileNameOf(path) {
  return path.slice(path.lastIndexOf("/") + 1);
}
function baseNameOf(path) {
  const fileName = fileNameOf(path);
  const dot = fileName.lastIndexOf(".");
  return dot <= 0 ? fileName : fileName.slice(0, dot);
}
function extensionOf(path) {
  const fileName = fileNameOf(path);
  const dot = fileName.lastIndexOf(".");
  return dot <= 0 ? "" : fileName.slice(dot + 1).toLowerCase();
}
function resolveRelativePath(baseDirectory, target) {
  if (target === "" || target.startsWith("/")) return null;
  const resolved = [];
  for (const segment of `${baseDirectory}/${target}`.split("/")) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      if (resolved.length === 0) return null;
      resolved.pop();
      continue;
    }
    resolved.push(segment);
  }
  return resolved.length === 0 ? null : resolved.join("/");
}
function relativePathFrom(fromFilePath, toPath) {
  const fromSegments = directoryOf(fromFilePath).split("/").filter((segment) => segment !== "");
  const toSegments = toPath.split("/");
  let common = 0;
  while (common < fromSegments.length && common < toSegments.length - 1 && fromSegments[common] === toSegments[common]) {
    common += 1;
  }
  const up = Array.from({ length: fromSegments.length - common }, () => "..");
  return [...up, ...toSegments.slice(common)].join("/");
}
function encodePathForMarkdownUrl(path) {
  return path.split("/").map((segment) => encodeURIComponent(segment).replace(/\(/g, "%28").replace(/\)/g, "%29")).join("/");
}

// src/normalize/assets.ts
var IMAGE_EXTENSIONS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "avif"]);
var VIDEO_EXTENSIONS = /* @__PURE__ */ new Set(["mp4", "webm", "mov"]);
var AUDIO_EXTENSIONS = /* @__PURE__ */ new Set(["mp3", "m4a", "wav", "ogg"]);
function classifyAssetPath(path) {
  const extension = extensionOf(path);
  if (IMAGE_EXTENSIONS.has(extension)) return "image";
  if (VIDEO_EXTENSIONS.has(extension)) return "video";
  if (AUDIO_EXTENSIONS.has(extension)) return "audio";
  if (extension === "pdf") return "pdf";
  if (extension === "svg") return "svg";
  return "unsupported";
}
function isTransferableAsset(kind) {
  return kind === "image" || kind === "video" || kind === "audio" || kind === "pdf";
}
function isMarkdownPath(path) {
  return /\.md$/i.test(path);
}

// src/content/issues.ts
var IssueCollector = class {
  issues = [];
  seen = /* @__PURE__ */ new Set();
  error(message) {
    this.add("error", message);
  }
  warning(message) {
    this.add("warning", message);
  }
  add(level, message) {
    const key = `${level}
${message}`;
    if (this.seen.has(key)) return;
    this.seen.add(key);
    this.issues.push({ level, message });
  }
  list() {
    return [...this.issues];
  }
};

// src/normalize/segments.ts
var QUOTE_LINE = /^( {0,3})>[ \t]?([\s\S]*)$/;
var ASCII_PUNCTUATION = /^[!-/:-@[-`{-~]$/;
var SINGLE_LINE_BLOCK = /^(?:#{1,6}(?:\s|$)|\||:{2,}|([-*_])(?:[ \t]*\1){2,}\s*$|(?:=+|-+)\s*$)/;
var BLOCK_START = /^(?:(?:[-+*]|\d{1,9}[.)])(?:\s|$)|<[A-Za-z/!?])/;
var TABLE_DELIMITER = /^\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?\s*$/;
var LIST_MARKERS = String.raw`(?:(?:[-+*]|\d{1,9}[.)])[ \t]+)*`;
var OBSIDIAN_BLOCK_COMMENT = new RegExp(String.raw`^([ \t]*${LIST_MARKERS})%%[^%]*$`);
var HTML_BLOCK_COMMENT = new RegExp(String.raw`^( {0,3}${LIST_MARKERS})<!--`);
var COMMENT_CLOSE = { html: "-->", obsidian: "%%" };
function readFence(line) {
  const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line.replace(/\r$/, ""));
  if (match === null) return null;
  const marker = match[1];
  const character = marker[0];
  if (character === "`" && match[2]?.includes("`") === true) return null;
  return { fence: { character, length: marker.length }, info: match[2] ?? "" };
}
function closesFence(line, open) {
  const read = readFence(line);
  if (read === null) return false;
  return read.fence.character === open.character && read.fence.length >= open.length && read.info.trim() === "";
}
function readQuote(text, limit = Infinity) {
  let depth = 0;
  let content = text;
  while (depth < limit) {
    const match = QUOTE_LINE.exec(content);
    if (match === null) break;
    content = match[2] ?? "";
    depth += 1;
  }
  return { depth, content };
}
function splitBodyLines(body) {
  const lines = [];
  let open = null;
  for (const text of body.split("\n")) {
    const line = {
      text,
      fenced: false,
      quoteDepth: 0,
      inlineCode: [],
      htmlComments: [],
      htmlBlock: false,
      obsidianComments: []
    };
    lines.push(line);
    if (open !== null) {
      const quote2 = readQuote(text, open.quoteDepth);
      if (quote2.depth === open.quoteDepth && !leavesListItem(quote2.content, open)) {
        line.quoteDepth = open.quoteDepth;
        if (open.kind === "fence") {
          line.fenced = true;
          if (closesFence(quote2.content, open)) open = null;
        } else {
          const start = text.length - quote2.content.length;
          open = readComment(line, open, start, start);
        }
        continue;
      }
    }
    const quote = readQuote(text);
    line.quoteDepth = quote.depth;
    const read = readFence(quote.content);
    if (read !== null) {
      line.fenced = true;
      open = { kind: "fence", ...read.fence, quoteDepth: quote.depth };
      continue;
    }
    open = startComment(line, text.length - quote.content.length, quote.depth);
  }
  markInlineSpans(lines);
  return lines;
}
function leavesListItem(content, open) {
  if (open.kind === "fence" || open.indent === 0 || content.trim() === "") return false;
  return columnsOf(content.slice(0, content.length - content.trimStart().length)) < open.indent;
}
function columnsOf(text) {
  let columns = 0;
  for (const char of text) columns = char === "	" ? columns - columns % 4 + 4 : columns + 1;
  return columns;
}
function startComment(line, from, quoteDepth) {
  const rest = line.text.slice(from);
  const obsidian = OBSIDIAN_BLOCK_COMMENT.exec(rest);
  const html = obsidian === null ? HTML_BLOCK_COMMENT.exec(rest) : null;
  const match = obsidian ?? html;
  if (match === null) return null;
  const prefix = match[1];
  const start = from + prefix.length;
  return readComment(
    line,
    {
      kind: obsidian === null ? "html" : "obsidian",
      quoteDepth,
      indent: html !== null && prefix.trim() !== "" ? columnsOf(prefix) : 0
    },
    start,
    start + 2
  );
}
function readComment(line, open, start, searchFrom) {
  const ranges = open.kind === "html" ? line.htmlComments : line.obsidianComments;
  if (open.kind === "html") line.htmlBlock = true;
  const marker = COMMENT_CLOSE[open.kind];
  const close = line.text.indexOf(marker, searchFrom);
  if (close === -1) {
    pushRange(ranges, start, contentEnd(line.text));
    return open;
  }
  const end = close + marker.length;
  pushRange(ranges, start, end);
  return open.kind === "obsidian" ? startComment(line, end, open.quoteDepth) : null;
}
function contentEnd(text) {
  return text.endsWith("\r") ? text.length - 1 : text.length;
}
function pushRange(ranges, start, end) {
  if (start < end) ranges.push({ start, end });
}
function joinBodyLines(lines) {
  return lines.join("\n");
}
function inlineLineOf(line) {
  if (line.fenced) return { line, text: "" };
  let text = line.text;
  for (const range of [...line.htmlComments, ...line.obsidianComments]) {
    text = text.slice(0, range.start) + " ".repeat(range.end - range.start) + text.slice(range.end);
  }
  return { line, text };
}
function markInlineSpans(lines) {
  let paragraph = [];
  let previous = null;
  let tableDepth = null;
  const flush = () => {
    if (paragraph.length > 0) assignInlineSpans(paragraph);
    paragraph = [];
  };
  const pushAlone = (entry) => {
    flush();
    paragraph.push(entry);
    flush();
  };
  for (const entry of lines.map(inlineLineOf)) {
    if (entry.line.htmlBlock) {
      pushAlone(entry);
      previous = null;
      tableDepth = null;
      continue;
    }
    const { quoteDepth } = entry.line;
    const content = readQuote(entry.text).content.trimStart();
    if (content.trim() === "") {
      flush();
      previous = null;
      tableDepth = null;
      continue;
    }
    const singleLine = SINGLE_LINE_BLOCK.test(content);
    const blockStart = BLOCK_START.test(content);
    const header = previous;
    previous = entry;
    if (tableDepth !== null) {
      if (quoteDepth === tableDepth && (content.startsWith("|") || !(singleLine || blockStart))) {
        pushAlone(entry);
        continue;
      }
      tableDepth = null;
    }
    if (header !== null && header.line.quoteDepth === quoteDepth && content.includes("|") && TABLE_DELIMITER.test(content)) {
      if (paragraph.at(-1) === header) {
        paragraph.pop();
        pushAlone(header);
      }
      pushAlone(entry);
      tableDepth = quoteDepth;
      continue;
    }
    if (singleLine || blockStart || quoteDepth !== paragraph.at(-1)?.line.quoteDepth) {
      flush();
    }
    paragraph.push(entry);
    if (singleLine) flush();
  }
  flush();
}
function assignInlineSpans(paragraph) {
  const spans = findInlineSpans(joinBodyLines(paragraph.map((entry) => entry.text)));
  let offset = 0;
  let next = 0;
  for (const { line, text } of paragraph) {
    const end = offset + text.length;
    while (next < spans.length && spans[next].end <= offset) next += 1;
    for (let index = next; index < spans.length; index += 1) {
      const span = spans[index];
      if (span.start >= end) break;
      const ranges = span.kind === "code" ? line.inlineCode : span.kind === "html" ? line.htmlComments : line.obsidianComments;
      ranges.push({
        start: Math.max(span.start, offset) - offset,
        end: Math.min(span.end, end) - offset
      });
    }
    offset = end + 1;
  }
}
function findInlineSpans(text) {
  const spans = [];
  let index = 0;
  let htmlCommentClosable = true;
  while (index < text.length) {
    const char = text[index];
    if (char === "\\" && ASCII_PUNCTUATION.test(text[index + 1] ?? "")) {
      index += 2;
      continue;
    }
    if (char === "`") {
      let length = 0;
      while (text[index + length] === "`") length += 1;
      const close = findClosingBackticks(text, index + length, length);
      if (close === -1) {
        index += length;
        continue;
      }
      spans.push({ kind: "code", start: index, end: close + length });
      index = close + length;
      continue;
    }
    if (htmlCommentClosable && text.startsWith("<!--", index)) {
      const close = text.indexOf("-->", index + 2);
      if (close === -1) {
        htmlCommentClosable = false;
      } else {
        spans.push({ kind: "html", start: index, end: close + 3 });
        index = close + 3;
        continue;
      }
    }
    if (text.startsWith("%%", index)) {
      const close = text.indexOf("%%", index + 2);
      if (close === -1 || text.slice(index + 2, close).includes("\n")) {
        index += 2;
        continue;
      }
      spans.push({ kind: "obsidian", start: index, end: close + 2 });
      index = close + 2;
      continue;
    }
    index += 1;
  }
  return spans;
}
function findClosingBackticks(text, from, length) {
  let index = from;
  while (index < text.length) {
    const next = text.indexOf("`", index);
    if (next === -1) return -1;
    let run = 0;
    while (text[next + run] === "`") run += 1;
    if (run === length) return next;
    index = next + run;
  }
  return -1;
}
var keep = (text) => text;
function mapCodeAndHtmlComments(body, outside, inside) {
  return joinBodyLines(
    splitBodyLines(body).map((line) => {
      if (line.fenced) return inside(line.text);
      const ranges = [...line.inlineCode, ...line.htmlComments].sort(
        (left, right) => left.start - right.start
      );
      let result = "";
      let index = 0;
      for (const range of ranges) {
        if (range.start > index) result += outside(line.text.slice(index, range.start));
        result += inside(line.text.slice(range.start, range.end));
        index = range.end;
      }
      return index < line.text.length ? result + outside(line.text.slice(index)) : result;
    })
  );
}
function replaceOutsideCodeAndHtmlComments(body, replace) {
  return mapCodeAndHtmlComments(body, replace, keep);
}
function replaceInsideCodeAndHtmlComments(body, replace) {
  return mapCodeAndHtmlComments(body, keep, replace);
}

// src/normalize/text.ts
function escapeBracketLabel(text) {
  return text.replace(/([\\[\]])/g, "\\$1");
}
function escapeInlineText(text) {
  return text.replace(/([[\]])/g, "\\$1");
}
function containerFenceFor(content) {
  let longest = 2;
  for (const line of content.split("\n")) {
    const match = /^ {0,3}(:{3,})/.exec(line);
    if (match !== null) longest = Math.max(longest, match[1].length);
  }
  return ":".repeat(longest + 1);
}

// src/normalize/callout.ts
var CALLOUT_TYPES = /* @__PURE__ */ new Map([
  ["note", "note"],
  ["abstract", "note"],
  ["summary", "note"],
  ["tldr", "note"],
  ["example", "note"],
  ["quote", "note"],
  ["cite", "note"],
  ["info", "info"],
  ["todo", "check"],
  ["success", "check"],
  ["check", "check"],
  ["done", "check"],
  ["tip", "tip"],
  ["hint", "tip"],
  ["important", "tip"],
  ["question", "help"],
  ["help", "help"],
  ["faq", "help"],
  ["warning", "warning"],
  ["caution", "warning"],
  ["attention", "warning"],
  ["failure", "alert"],
  ["fail", "alert"],
  ["missing", "alert"],
  ["danger", "alert"],
  ["error", "alert"],
  ["bug", "alert"]
]);
var CALLOUT_HEAD = /^\[!([^\]\n]*)\]([+-]?)([\s\S]*)$/;
function normalizeCallouts(body, issues) {
  const lines = splitBodyLines(body);
  const result = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (line === void 0) break;
    if (line.quoteDepth === 0) {
      result.push(line.text);
      index += 1;
      continue;
    }
    const block = [];
    while (index < lines.length) {
      const current = lines[index];
      if (current === void 0 || current.quoteDepth === 0) break;
      block.push(current);
      index += 1;
    }
    appendBlock(result, block, lines[index]?.text, issues);
  }
  return joinBodyLines(result);
}
function appendBlock(result, block, nextText, issues) {
  const first = block[0];
  if (first === void 0) return;
  const quote = QUOTE_LINE.exec(first.text);
  const head = quote === null ? null : parseCalloutHead(quote[2] ?? "");
  if (quote === null || head === null) {
    for (const line of block) result.push(rewriteNestedCallout(line.text, line.fenced, issues));
    return;
  }
  const indent = quote[1] ?? "";
  const eol = first.text.endsWith("\r") ? "\r" : "";
  const label = buildLabel(titleOf(head));
  const type = resolveType(head.identifier, issues);
  const content = dropTrailingBlank(
    block.slice(1).map((line) => rewriteNestedCallout(stripOneQuote(line.text), line.fenced, issues))
  );
  const fence = containerFenceFor(joinBodyLines(content));
  const previous = result.at(-1);
  if (previous !== void 0 && !isBlank(previous)) result.push(eol);
  result.push(`${indent}${fence}${type}${label}${eol}`);
  for (const line of content) result.push(isBlank(line) ? line : indent + line);
  result.push(`${indent}${fence}${eol}`);
  if (nextText !== void 0 && !isBlank(nextText)) result.push(eol);
}
function parseCalloutHead(text) {
  const match = CALLOUT_HEAD.exec(text);
  if (match === null) return null;
  return { identifier: (match[1] ?? "").trim(), title: (match[3] ?? "").trim() };
}
function titleOf(head) {
  if (head.title !== "") return head.title;
  const identifier = head.identifier;
  if (identifier === "") return "";
  return identifier.charAt(0).toUpperCase() + identifier.slice(1).toLowerCase();
}
function buildLabel(title) {
  return title === "" ? "" : `[${escapeBracketLabel(title)}]`;
}
function resolveType(identifier, issues) {
  const type = CALLOUT_TYPES.get(identifier.toLowerCase());
  if (type !== void 0) return type;
  if (identifier !== "") {
    issues.warning(getTranslations().normalize.unsupportedCalloutType(identifier));
  }
  return "note";
}
function rewriteNestedCallout(line, fenced, issues) {
  if (fenced) return line;
  const eol = line.endsWith("\r") ? "\r" : "";
  const { markers, rest } = splitQuoteMarkers(eol === "" ? line : line.slice(0, -1));
  if (markers === "") return line;
  const head = parseCalloutHead(rest);
  if (head === null) return line;
  issues.warning(getTranslations().normalize.nestedCallout);
  return markers + titleOf(head) + eol;
}
function splitQuoteMarkers(line) {
  let rest = line;
  for (; ; ) {
    const match = QUOTE_LINE.exec(rest);
    if (match === null) break;
    rest = match[2] ?? "";
  }
  return { markers: line.slice(0, line.length - rest.length), rest };
}
function stripOneQuote(line) {
  return QUOTE_LINE.exec(line)?.[2] ?? line;
}
function dropTrailingBlank(lines) {
  let end = lines.length;
  while (end > 0 && isBlank(lines[end - 1] ?? "")) end -= 1;
  return lines.slice(0, end);
}
function isBlank(line) {
  return line.trim() === "";
}

// src/normalize/comment.ts
function removeObsidianComments(body) {
  return joinBodyLines(
    splitBodyLines(body).map(({ text, obsidianComments }) => {
      let result = "";
      let index = 0;
      for (const range of obsidianComments) {
        result += text.slice(index, range.start);
        index = range.end;
      }
      return result + text.slice(index);
    })
  );
}

// src/normalize/highlight.ts
var HIGHLIGHT_COLORS = /* @__PURE__ */ new Map([
  ["\u{1F534}", "red"],
  ["\u{1F7E5}", "red"],
  ["\u{1F7E0}", "orange"],
  ["\u{1F7E7}", "orange"],
  ["\u{1F7E1}", "yellow"],
  ["\u{1F7E8}", "yellow"],
  ["\u{1F7E2}", "green"],
  ["\u{1F7E9}", "green"],
  ["\u{1F535}", "blue"],
  ["\u{1F7E6}", "blue"],
  ["\u{1F7E3}", "purple"],
  ["\u{1F7EA}", "purple"]
]);
var WHITESPACE = /^\s$/;
function normalizeHighlights(body) {
  return joinBodyLines(
    splitBodyLines(body).map((line) => line.fenced ? line.text : normalizeLine(line))
  );
}
function normalizeLine({ text: line, inlineCode }) {
  const lastClose = lastCloseIndex(line);
  const codeEnds = new Map(inlineCode.map((code) => [code.start, code.end]));
  let result = "";
  let index = 0;
  let escapedTail = false;
  while (index < line.length) {
    const codeEnd = codeEnds.get(index);
    if (codeEnd !== void 0) {
      result += line.slice(index, codeEnd);
      index = codeEnd;
      escapedTail = false;
      continue;
    }
    const char = line[index];
    if (char === "\\" && ASCII_PUNCTUATION.test(line[index + 1] ?? "")) {
      result += line.slice(index, index + 2);
      index += 2;
      escapedTail = true;
      continue;
    }
    const highlight = readHighlight(line, index, lastClose);
    if (highlight !== null) {
      const marker = toMarker(highlight.content);
      if (marker === null) {
        result += line.slice(index, highlight.end);
      } else {
        if (result.endsWith(":") && !escapedTail) result = `${result.slice(0, -1)}\\:`;
        result += marker;
      }
      index = highlight.end;
      escapedTail = false;
      continue;
    }
    result += char;
    index += 1;
    escapedTail = false;
  }
  return result;
}
function readHighlight(line, start, lastClose) {
  if (start + 3 > lastClose) return null;
  if (!line.startsWith("==", start) || line.startsWith("====", start)) return null;
  if (WHITESPACE.test(line[start + 2] ?? " ")) return null;
  for (let close = start + 3; close <= lastClose; close += 1) {
    if (isClose(line, close)) return { content: line.slice(start + 2, close), end: close + 2 };
  }
  return null;
}
function lastCloseIndex(line) {
  for (let close = line.length - 2; close >= 1; close -= 1) {
    if (isClose(line, close)) return close;
  }
  return -1;
}
function isClose(line, close) {
  return line[close] === "=" && line[close + 1] === "=" && !WHITESPACE.test(line[close - 1] ?? "");
}
function toMarker(content) {
  const emoji = String.fromCodePoint(content.codePointAt(0));
  const color = HIGHLIGHT_COLORS.get(emoji);
  if (color === void 0) return null;
  const text = content.slice(emoji.length);
  if (text === "" || !closesAsLabel(text)) return null;
  return `:marker[${text}]{${color}}`;
}
function closesAsLabel(text) {
  const label = `${text}]`;
  let depth = 0;
  for (let index = 0; index < label.length; index += 1) {
    const char = label[index];
    const next = label[index + 1];
    if (char === "\\" && (next === "[" || next === "]" || next === "\\")) {
      index += 1;
    } else if (char === "[") {
      depth += 1;
    } else if (char === "]") {
      if (depth === 0) return index === label.length - 1;
      depth -= 1;
    }
  }
  return false;
}

// src/normalize/url.ts
var ALLOWED_LINK_SCHEMES = /* @__PURE__ */ new Set(["http:", "https:", "mailto:"]);
var CONTROL_AND_SPACE_PATTERN = /[\u0000-\u0020\u007F]+/g;
var SCHEME_PATTERN = /^([a-z][a-z\d+.-]*:)/i;
var NUL = "\0";
function compactForSchemeCheck(value) {
  return value.replace(CONTROL_AND_SPACE_PATTERN, "");
}
function isSchemeRelative(value) {
  return value.replaceAll("\\", "/").startsWith("//");
}
function classifyReferenceUrl(url) {
  const compact = compactForSchemeCheck(url);
  if (compact.startsWith("#")) return "fragment";
  if (isSchemeRelative(compact)) return "disallowed";
  const scheme = SCHEME_PATTERN.exec(compact)?.[1]?.toLowerCase();
  if (scheme !== void 0) {
    return ALLOWED_LINK_SCHEMES.has(scheme) ? "absolute" : "disallowed";
  }
  return "relative";
}
function isHttpsUrl(url) {
  const compact = compactForSchemeCheck(url);
  if (isSchemeRelative(compact)) return false;
  return /^https:/i.test(compact);
}
function decodeReferencePath(url) {
  const hash = url.indexOf("#");
  const beforeFragment = hash === -1 ? url : url.slice(0, hash);
  const query = beforeFragment.indexOf("?");
  const path = query === -1 ? beforeFragment : beforeFragment.slice(0, query);
  try {
    const decoded = decodeURIComponent(path);
    return decoded.includes(NUL) ? null : decoded;
  } catch {
    return null;
  }
}

// src/normalize/references.ts
var DESTINATION = "(<[^<>]*>|(?:[^\\s()]|\\([^\\s()]*\\))*)";
var TITLE = `(?:\\s+(?:"[^"]*"|'[^']*'|\\([^()]*\\)))?`;
var INLINE_DESTINATION = new RegExp(`\\]\\(\\s*${DESTINATION}${TITLE}\\s*\\)`, "g");
var REFERENCE_DEFINITION = new RegExp(
  `^ {0,3}\\[[^\\]]*\\]:\\s*${DESTINATION}${TITLE}\\s*$`,
  "gm"
);
var HTML_ATTRIBUTE = /(?:^|[\s"'])(?:src|href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
var DIRECTIVE_URL = /::(?:audio|file)(?:\[[^\]]*\])?\{[^}]*?\burl\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
function collectReferences(body, context, issues) {
  const baseDirectory = directoryOf(context.articleVaultPath);
  const seen = /* @__PURE__ */ new Set();
  const assetPaths = /* @__PURE__ */ new Set();
  const linkedArticlePaths = /* @__PURE__ */ new Set();
  for (const found of findDestinations(maskCodeAndHtmlComments(body))) {
    if (seen.has(found.text)) continue;
    seen.add(found.text);
    const target = readDestination(found.text);
    if (target === null) continue;
    const vaultPath = resolveRelativePath(baseDirectory, target);
    if (vaultPath === null) {
      issues.warning(getTranslations().normalize.outsideVault(found.text));
      continue;
    }
    if (isMarkdownPath(vaultPath)) {
      collectArticleLink(vaultPath, context, linkedArticlePaths);
      continue;
    }
    collectAsset(vaultPath, context, issues, assetPaths);
  }
  return { assetPaths: [...assetPaths], linkedArticlePaths: [...linkedArticlePaths] };
}
function maskCodeAndHtmlComments(body) {
  return replaceInsideCodeAndHtmlComments(body, (code) => " ".repeat(code.length));
}
function quotedOrBare(match) {
  return match[1] ?? match[2] ?? match[3] ?? "";
}
function findDestinations(masked) {
  const found = [];
  for (const match of masked.matchAll(INLINE_DESTINATION)) {
    found.push({ index: match.index, text: match[1] ?? "" });
  }
  for (const match of masked.matchAll(REFERENCE_DEFINITION)) {
    found.push({ index: match.index, text: match[1] ?? "" });
  }
  for (const match of masked.matchAll(HTML_ATTRIBUTE)) {
    found.push({ index: match.index, text: quotedOrBare(match) });
  }
  for (const match of masked.matchAll(DIRECTIVE_URL)) {
    found.push({ index: match.index, text: quotedOrBare(match) });
  }
  return found.sort((left, right) => left.index - right.index);
}
function readDestination(destination) {
  const trimmed = destination.trim();
  const url = (trimmed.startsWith("<") && trimmed.endsWith(">") ? trimmed.slice(1, -1) : trimmed).trim();
  if (classifyReferenceUrl(url) !== "relative") return null;
  const path = decodeReferencePath(url);
  if (path === null || path === "" || path.startsWith("/")) return null;
  return path;
}
function collectArticleLink(vaultPath, context, into) {
  const articlePath = toContentRootRelative(vaultPath, context.contentRoot);
  if (articlePath === null || !isArticlePath(articlePath)) return;
  into.add(articlePath);
}
function collectAsset(vaultPath, context, issues, into) {
  const t = getTranslations().normalize;
  if (context.findByPath(vaultPath) === null) {
    issues.error(t.referencedFileNotFound(vaultPath));
    return;
  }
  const kind = classifyAssetPath(vaultPath);
  if (isTransferableAsset(kind)) {
    if (!isCanonicalPath(vaultPath)) {
      issues.warning(t.unusablePathCharacters(vaultPath));
      return;
    }
    into.add(vaultPath);
    return;
  }
  if (kind === "svg") issues.warning(t.svgDropped(vaultPath));
}

// src/normalize/heading-anchor.ts
function headingAnchorId(text) {
  const id = text.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\p{L}\p{N}\-_]/gu, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
  return id === "" ? null : id;
}

// src/normalize/wikilink.ts
var WIKILINK_PATTERN = /(!?)\[\[(.*?)\]\]/g;
var SIZE_DISPLAY_PATTERN = /^\d+(x\d+)?$/;
function normalizeWikilinks(body, context, issues) {
  return replaceOutsideCodeAndHtmlComments(
    body,
    (text) => text.replace(
      WIKILINK_PATTERN,
      (_match, bang, inner) => convertWikilink(parseWikilink(inner), bang === "!", context, issues)
    )
  );
}
function parseWikilink(inner) {
  const bar = inner.indexOf("|");
  const target = bar === -1 ? inner : inner.slice(0, bar);
  const display = bar === -1 ? null : inner.slice(bar + 1);
  const hash = target.indexOf("#");
  const subpath = hash === -1 ? null : target.slice(hash);
  return {
    target,
    // 空の表示名はラベルにできないので、指定なしと同じ扱いにする
    display: display === null || display === "" ? null : display,
    linkpath: (hash === -1 ? target : target.slice(0, hash)).trim(),
    subpath,
    subpathText: subpath === null ? "" : subpath.slice(subpath.lastIndexOf("#") + 1),
    block: subpath !== null && subpath.startsWith("#^")
  };
}
function displayTextOf(parts) {
  return escapeInlineText(parts.display ?? parts.target);
}
function markdownLink(label, url) {
  return `[${escapeBracketLabel(label)}](${url})`;
}
function convertWikilink(parts, embed, context, issues) {
  if (parts.linkpath === "") return convertSelfLink(parts, embed, issues);
  const t = getTranslations().normalize;
  const file = context.resolveLinkpath(parts.linkpath);
  if (file === null) {
    issues.warning(t.unresolvedLink(parts.linkpath));
    return displayTextOf(parts);
  }
  if (!isCanonicalPath(file.path)) {
    issues.warning(t.unusablePathCharacters(file.path));
    return displayTextOf(parts);
  }
  const url = encodePathForMarkdownUrl(relativePathFrom(context.articleVaultPath, file.path));
  return isMarkdownPath(file.path) ? convertNoteLink(parts, embed, file.path, url, context, issues) : convertAssetLink(parts, embed, file.path, url, issues);
}
function convertSelfLink(parts, embed, issues) {
  const t = getTranslations().normalize;
  if (embed) issues.warning(t.noteEmbed);
  const label = parts.display ?? parts.subpathText;
  if (parts.block) {
    issues.warning(t.blockReferenceTextOnly);
    return escapeInlineText(label);
  }
  const anchor = headingAnchorId(parts.subpathText);
  if (anchor === null) {
    issues.warning(t.unresolvedHeading(parts.subpathText));
    return escapeInlineText(label);
  }
  return markdownLink(label, `#${anchor}`);
}
function convertNoteLink(parts, embed, filePath, url, context, issues) {
  const t = getTranslations().normalize;
  const articlePath = toContentRootRelative(filePath, context.contentRoot);
  if (articlePath === null || !isArticlePath(articlePath)) {
    issues.warning(t.unpublishedNoteLink(filePath));
    return displayTextOf(parts);
  }
  if (embed) issues.warning(t.noteEmbed);
  return markdownLink(parts.display ?? parts.target, `${url}${noteFragment(parts, issues)}`);
}
function noteFragment(parts, issues) {
  if (parts.subpath === null) return "";
  const t = getTranslations().normalize;
  if (parts.block) {
    issues.warning(t.blockReferenceToTop);
    return "";
  }
  const anchor = headingAnchorId(parts.subpathText);
  if (anchor === null) {
    issues.warning(t.unresolvedHeading(parts.subpathText));
    return "";
  }
  return `#${anchor}`;
}
function convertAssetLink(parts, embed, filePath, url, issues) {
  const t = getTranslations().normalize;
  const kind = classifyAssetPath(filePath);
  if (kind === "svg") {
    issues.warning(t.svgTextOnly(filePath));
    return displayTextOf(parts);
  }
  if (!isTransferableAsset(kind)) {
    issues.warning(t.unsupportedFormatTextOnly(filePath));
    return displayTextOf(parts);
  }
  if (parts.subpath !== null) {
    issues.warning(t.ignoredOption(parts.subpath));
  }
  if (!embed) return markdownLink(parts.display ?? parts.target, url);
  return `!${markdownLink(embedAssetLabel(parts, filePath, issues), url)}`;
}
function embedAssetLabel(parts, filePath, issues) {
  if (parts.display === null) return baseNameOf(filePath);
  if (SIZE_DISPLAY_PATTERN.test(parts.display)) {
    issues.warning(getTranslations().normalize.imageSizeIgnored);
    return baseNameOf(filePath);
  }
  return parts.display;
}

// src/normalize/note.ts
function normalizeNote(input) {
  const { context } = input;
  const issues = new IssueCollector();
  const title = baseNameOf(context.articlePath);
  let split;
  try {
    split = splitNote(input.markdown);
  } catch (error) {
    issues.error(messageOf(error));
    return {
      markdown: input.markdown,
      title,
      draft: false,
      assetPaths: [],
      declaredAssetPaths: [],
      linkedArticlePaths: [],
      issues: issues.list()
    };
  }
  let frontmatter;
  try {
    frontmatter = readFrontmatter(split.yaml, input.parseYaml);
  } catch (error) {
    issues.error(messageOf(error));
    frontmatter = {
      title: void 0,
      draft: false,
      slug: void 0,
      thumbnail: void 0,
      cover: void 0
    };
  }
  const normalizedBody = normalizeHighlights(
    normalizeWikilinks(
      normalizeCallouts(removeObsidianComments(split.body), issues),
      context,
      issues
    )
  );
  const references = collectReferences(normalizedBody, context, issues);
  const frontmatterAssets = [
    resolveFrontmatterImage(frontmatter.thumbnail, "thumbnail", context, issues),
    resolveFrontmatterImage(frontmatter.cover, "cover", context, issues)
  ].filter((path) => path !== null);
  return {
    markdown: split.head + normalizedBody,
    title: frontmatter.title ?? title,
    draft: frontmatter.draft,
    assetPaths: unique([...references.assetPaths, ...frontmatterAssets]),
    declaredAssetPaths: declaredAssetPaths(references.assetPaths, frontmatterAssets, issues),
    linkedArticlePaths: references.linkedArticlePaths,
    issues: issues.list()
  };
}
function declaredAssetPaths(bodyAssetPaths, frontmatterAssets, issues) {
  const t = getTranslations().normalize;
  const declared = unique(bodyAssetPaths).slice(0, MAX_ARTICLE_ASSET_PATHS);
  if (unique(bodyAssetPaths).length > MAX_ARTICLE_ASSET_PATHS) {
    issues.error(t.tooManyAssets(MAX_ARTICLE_ASSET_PATHS));
  }
  for (const path of frontmatterAssets) {
    if (declared.includes(path)) continue;
    if (declared.length >= MAX_ARTICLE_ASSET_PATHS) {
      issues.warning(t.assetLimitReached);
      break;
    }
    declared.push(path);
  }
  return declared;
}
function resolveFrontmatterImage(value, key, context, issues) {
  if (value === void 0) return null;
  const t = getTranslations().normalize;
  if (classifyReferenceUrl(value) !== "relative") {
    if (isHttpsUrl(value)) return null;
    issues.warning(t.frontmatterImageUnusableUrl(key));
    return null;
  }
  const decoded = decodeReferencePath(value);
  const resolved = decoded === null ? null : resolveRelativePath(directoryOf(context.articleVaultPath), decoded);
  if (resolved === null) {
    issues.warning(t.frontmatterImageUnresolved(key, value));
    return null;
  }
  if (classifyAssetPath(resolved) !== "image") {
    issues.warning(t.frontmatterImageNotRaster(key, value));
    return null;
  }
  if (context.findByPath(resolved) === null) {
    issues.warning(t.frontmatterImageNotFound(key, resolved));
    return null;
  }
  if (!isCanonicalPath(resolved)) {
    issues.warning(t.unusablePathCharacters(resolved));
    return null;
  }
  return resolved;
}
function unique(paths) {
  return [...new Set(paths)];
}
function messageOf(error) {
  return error instanceof FrontmatterError ? error.message : getTranslations().normalize.frontmatterUnreadable;
}

// src/sync/scan.ts
var ScanAbortedError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ScanAbortedError";
  }
};
var ScanCancelledError = class extends Error {
  constructor() {
    super(getTranslations().publish.cancelled);
    this.name = "ScanCancelledError";
  }
};
async function scanVault(deps, contentRoot, scope) {
  const t = getTranslations().scan;
  const { vault } = deps;
  const byPath = indexFiles(vault.listFiles());
  const targets = collectNoteTargets(byPath, contentRoot, scope);
  if (targets.length > MAX_MANIFEST_MARKDOWN_ENTRIES) {
    throw new ScanAbortedError(t.tooManyMarkdown(targets.length, MAX_MANIFEST_MARKDOWN_ENTRIES));
  }
  const markdownAmount = {
    count: targets.length,
    bytes: targets.reduce((total, target) => total + target.file.size, 0)
  };
  if (markdownAmount.count > CONFIRM_SCAN_MARKDOWN_COUNT || markdownAmount.bytes > CONFIRM_SCAN_MARKDOWN_BYTES) {
    if (!await deps.confirmNotes(markdownAmount)) throw new ScanCancelledError();
  }
  const entries = [];
  const articles = [];
  const referencedAssets = /* @__PURE__ */ new Set();
  const noteBySha = /* @__PURE__ */ new Map();
  let markdownBytes = 0;
  for (const [index, target] of targets.entries()) {
    const note = await readNote(deps, byPath, contentRoot, target);
    const bytes = new TextEncoder().encode(note.markdown);
    if (bytes.byteLength > MAX_MARKDOWN_FILE_BYTES) {
      throw new ScanAbortedError(
        t.markdownTooLarge(formatBytes(MAX_MARKDOWN_FILE_BYTES), target.articlePath)
      );
    }
    const sha2562 = await sha256Hex(bytes);
    entries.push({
      path: target.articlePath,
      kind: "markdown",
      sha256: sha2562,
      bytes: bytes.byteLength,
      ...note.declaredAssetPaths.length > 0 ? { assetPaths: note.declaredAssetPaths } : {},
      ...note.linkedArticlePaths.length > 0 ? { linkedArticlePaths: note.linkedArticlePaths } : {}
    });
    articles.push({
      path: target.articlePath,
      title: note.title,
      draft: note.draft,
      issues: note.issues
    });
    for (const path of note.assetPaths) referencedAssets.add(path);
    noteBySha.set(sha2562, target);
    markdownBytes += bytes.byteLength;
    deps.onProgress?.({ phase: "notes", done: index + 1, total: targets.length });
  }
  const assetFiles = resolveAssets(referencedAssets, byPath);
  if (assetFiles.length > MAX_MANIFEST_ASSET_ENTRIES) {
    throw new ScanAbortedError(t.tooManyAssets(assetFiles.length, MAX_MANIFEST_ASSET_ENTRIES));
  }
  for (const file of assetFiles) assertAssetSize(file, file.size);
  const assetAmount = {
    count: assetFiles.length,
    bytes: assetFiles.reduce((total, file) => total + file.size, 0)
  };
  if (assetAmount.count > CONFIRM_SCAN_ASSET_COUNT || assetAmount.bytes > CONFIRM_SCAN_ASSET_BYTES) {
    if (!await deps.confirmAssets(assetAmount)) throw new ScanCancelledError();
  }
  const assetBySha = /* @__PURE__ */ new Map();
  let assetBytes = 0;
  for (const [index, file] of assetFiles.entries()) {
    const buffer = await readAssetBytes(vault, file);
    assertAssetSize(file, buffer.byteLength);
    const sha2562 = await sha256Hex(buffer);
    entries.push({ path: file.path, kind: "asset", sha256: sha2562, bytes: buffer.byteLength });
    assetBySha.set(sha2562, file);
    assetBytes += buffer.byteLength;
    deps.onProgress?.({ phase: "assets", done: index + 1, total: assetFiles.length });
  }
  const sorted = sortManifestEntries(entries);
  const collision = findCaseCollision(sorted);
  if (collision !== null) {
    throw new ScanAbortedError(t.caseCollision(collision.first, collision.second));
  }
  return {
    contentRoot,
    entries: sorted,
    manifestHash: await manifestHash(contentRoot, sorted),
    articles,
    summary: summarize(
      articles,
      { count: targets.length, bytes: markdownBytes },
      {
        count: assetFiles.length,
        bytes: assetBytes
      }
    ),
    loadBlob: (sha2562) => loadBlob(deps, byPath, contentRoot, { noteBySha, assetBySha }, sha2562)
  };
}
function indexFiles(files) {
  const byPath = /* @__PURE__ */ new Map();
  for (const file of files) {
    const existing = byPath.get(file.path);
    if (existing !== void 0) {
      throw new ScanAbortedError(
        getTranslations().scan.normalizationCollision(existing.vaultPath, file.vaultPath)
      );
    }
    byPath.set(file.path, file);
  }
  return byPath;
}
function collectNoteTargets(byPath, contentRoot, scope) {
  const targets = [];
  for (const file of byPath.values()) {
    if (scope !== void 0 && file.vaultPath !== scope.vaultPath) continue;
    if (file.extension !== "md") continue;
    const articlePath = toContentRootRelative(file.path, contentRoot);
    if (articlePath === null || contentKindFromPath(articlePath) === null) continue;
    if (!isCanonicalPath(articlePath)) {
      throw new ScanAbortedError(getTranslations().scan.unsupportedPathCharacters(file.vaultPath));
    }
    targets.push({ file, articlePath });
  }
  if (scope !== void 0 && targets.length === 0) {
    throw new ScanAbortedError(getTranslations().scan.notPublishTarget(scope.vaultPath));
  }
  return targets.sort((left, right) => left.articlePath < right.articlePath ? -1 : 1);
}
function resolveAssets(paths, byPath) {
  const files = [];
  for (const path of [...paths].sort()) {
    const file = byPath.get(path);
    if (file !== void 0) files.push(file);
  }
  return files;
}
async function readNote(deps, byPath, contentRoot, target) {
  const markdown = await readText(deps.vault, target.file);
  return normalizeNote({
    markdown,
    context: contextFor(deps.vault, byPath, contentRoot, target),
    parseYaml: deps.parseYaml
  });
}
function contextFor(vault, byPath, contentRoot, target) {
  return {
    articleVaultPath: target.file.path,
    articlePath: target.articlePath,
    contentRoot,
    // Obsidianの解決は正規化前のpathを起点にする（`TFile.path`をそのまま渡す契約）
    resolveLinkpath: (linkpath) => vault.resolveLinkpath(linkpath, target.file.vaultPath),
    findByPath: (path) => byPath.get(path) ?? null
  };
}
async function readText(vault, file) {
  let text;
  try {
    text = await vault.readText(file);
  } catch {
    throw new ScanAbortedError(unreadable(file));
  }
  if (text === "" && file.size > 0) throw new ScanAbortedError(unreadable(file));
  return text;
}
async function readAssetBytes(vault, file) {
  let buffer;
  try {
    buffer = await vault.readBinary(file);
  } catch {
    throw new ScanAbortedError(unreadable(file));
  }
  if (buffer.byteLength === 0 && file.size > 0) throw new ScanAbortedError(unreadable(file));
  return buffer;
}
function unreadable(file) {
  return getTranslations().scan.unreadable(file.path);
}
function assertAssetSize(file, bytes) {
  const limit = classifyAssetPath(file.path) === "image" ? MAX_IMAGE_FILE_BYTES : MAX_OTHER_ASSET_FILE_BYTES;
  if (bytes > limit) {
    throw new ScanAbortedError(getTranslations().scan.assetTooLarge(formatBytes(limit), file.path));
  }
}
async function loadBlob(deps, byPath, contentRoot, sources, sha2562) {
  const target = sources.noteBySha.get(sha2562);
  if (target !== void 0) {
    const note = await readNote(deps, byPath, contentRoot, target);
    return assertSameContent(new TextEncoder().encode(note.markdown), sha2562);
  }
  const file = sources.assetBySha.get(sha2562);
  if (file === void 0) throw new Error(`This file is not part of this publish: ${sha2562}`);
  return assertSameContent(new Uint8Array(await readAssetBytes(deps.vault, file)), sha2562);
}
async function assertSameContent(bytes, sha2562) {
  if (await sha256Hex(bytes) !== sha2562) {
    throw new ScanAbortedError(getTranslations().scan.vaultChanged);
  }
  return bytes.buffer;
}
function summarize(articles, markdown, asset) {
  let publishedCount = 0;
  let draftCount = 0;
  let errorCount = 0;
  let warningCount = 0;
  for (const article of articles) {
    if (article.draft) draftCount += 1;
    else publishedCount += 1;
    if (article.issues.some((issue) => issue.level === "error")) errorCount += 1;
    else if (article.issues.length > 0) warningCount += 1;
  }
  return { markdown, asset, publishedCount, draftCount, errorCount, warningCount };
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

// src/sync/publish.ts
async function publish(deps, scope) {
  const t = getTranslations().publish;
  const contentRoot = deps.settings().contentRoot;
  if (contentRoot === null) {
    deps.ui.notice(t.selectContentRootFirst, 8e3);
    return;
  }
  try {
    if (await reportResumedPush(deps)) return;
    deps.ui.progress(t.checkingConnection);
    const connection = await deps.client.getConnection();
    if (scope.kind === "note") {
      await publishNote(deps, contentRoot, connection, scope.vaultPath);
      return;
    }
    await publishAll2(deps, contentRoot, connection);
  } catch (error) {
    reportFailure(deps, error);
  }
}
async function publishAll2(deps, contentRoot, connection) {
  const vaultId = await resolveVaultId(deps, connection.source);
  if (vaultId === null) return;
  if (!await confirmContentRootChange(deps, connection.source, contentRoot)) return;
  const scan = await scan_(deps, contentRoot);
  if (scan === null) return;
  const { source, blog } = connection;
  const initialConnect = source.kind !== "obsidian" || source.vaultId !== vaultId;
  if (!initialConnect) {
    deps.ui.progress(getTranslations().push.begin);
    const applied = await deps.client.getAppliedManifest();
    const diff = diffAgainstApplied(scan.entries, applied.entries);
    const lastPush = deps.settings().lastPush;
    if (lastPush !== null && source.appliedRevision !== lastPush.revision) {
      const title = getTranslations().publish.overwrite.publishedFromAnotherDevice;
      if (!await deps.ui.confirm(overwriteRequest(diff, title))) return;
    }
    if (!await deps.ui.confirm(publishConfirmRequest(scan, blog, diff))) return;
  }
  const outcome = await push(deps, scan, {
    vaultId,
    baseRevision: initialConnect ? 0 : source.appliedRevision,
    blog,
    mode: "full",
    // 送信前の確認を省いたぶん、サーバーが求めなくてもpreflightの確認を1回出す
    requireConfirmation: initialConnect,
    confirmConflict: (applied) => deps.ui.confirm(
      overwriteRequest(
        diffAgainstApplied(scan.entries, applied.entries),
        getTranslations().publish.overwrite.anotherPublishApplied
      )
    )
  });
  await reportOutcome(deps, scan, outcome, { recordLastPush: true });
}
async function publishNote(deps, contentRoot, connection, vaultPath) {
  const t = getTranslations().publish;
  const settings = deps.settings();
  const { source } = connection;
  const lastPush = settings.lastPush;
  if (source.kind !== "obsidian" || settings.vaultId !== source.vaultId || source.appliedRevision < 1 || lastPush === null) {
    deps.ui.notice(t.partial.needsFullPublish, 1e4);
    return;
  }
  if (source.contentRoot !== contentRoot) {
    deps.ui.notice(t.partial.contentRootChanged, 1e4);
    return;
  }
  const scan = await scan_(deps, contentRoot, { vaultPath });
  if (scan === null) return;
  const [article] = scan.articles;
  if (article === void 0) {
    throw new ScanAbortedError(getTranslations().scan.notPublishTarget(vaultPath));
  }
  let revisionMatched = source.appliedRevision === lastPush.revision;
  if (!revisionMatched) {
    const ok = await deps.ui.confirm(anotherDeviceRequest(t.overwrite.publishedFromAnotherDevice));
    if (!ok) return;
  }
  if (!await deps.ui.confirm(publishNoteConfirmRequest(article, connection.blog))) return;
  const outcome = await push(deps, scan, {
    vaultId: source.vaultId,
    baseRevision: source.appliedRevision,
    blog: connection.blog,
    mode: "partial",
    confirmConflict: () => {
      revisionMatched = false;
      return deps.ui.confirm(anotherDeviceRequest(t.overwrite.anotherPublishApplied));
    }
  });
  await reportOutcome(deps, scan, outcome, {
    recordLastPush: revisionMatched
  });
}
async function reportResumedPush(deps) {
  const pushId = deps.secrets.getPendingPushId();
  if (pushId === null) return false;
  deps.ui.progress(getTranslations().publish.checkingPreviousPublish);
  const outcome = await resumePush(pushDeps(deps, null, null), pushId);
  if (outcome === null) {
    deps.secrets.clearPendingPushId();
    return false;
  }
  await reportOutcome(deps, null, outcome, {
    // 再開した部分反映は事前のrevision確認の結果が残っていないので`lastPush`を
    // 更新しない（次の全体反映で他端末の確認が1回余分に出るだけで済ませる）
    recordLastPush: outcome.status === "applied" && outcome.result.mode !== "partial"
  });
  return true;
}
async function scan_(deps, contentRoot, scope) {
  const t = getTranslations().publish;
  try {
    return await scanVault(
      {
        vault: deps.vault,
        parseYaml: deps.parseYaml,
        confirmNotes: (amount) => deps.ui.confirm(scanConfirmRequest("note", contentRoot, amount)),
        confirmAssets: (amount) => deps.ui.confirm(scanConfirmRequest("asset", contentRoot, amount)),
        onProgress: (progress) => deps.ui.progress(
          progress.phase === "notes" ? t.readingNotes : t.readingAssets,
          `${progress.done} / ${progress.total}`
        )
      },
      contentRoot,
      scope
    );
  } catch (error) {
    if (error instanceof ScanCancelledError) return null;
    throw error;
  }
}
function scanConfirmRequest(kind, contentRoot, amount) {
  const t = getTranslations().publish.scanConfirm;
  const isNote = kind === "note";
  return {
    title: isNote ? t.noteTitle : t.assetTitle,
    paragraphs: [
      isNote ? t.noteAmount(quoteContentRoot(contentRoot), amount.count, formatBytes(amount.bytes)) : t.assetAmount(quoteContentRoot(contentRoot), amount.count, formatBytes(amount.bytes)),
      ...isNote ? [t.noteWarning] : []
    ],
    confirmLabel: t.confirmLabel
  };
}
function publishConfirmRequest(scan, blog, diff) {
  const { confirmPublish: t, preflight } = getTranslations().publish;
  const { summary } = scan;
  const added = diff.added.length;
  const updated = diff.updated.length;
  return {
    title: t.title,
    paragraphs: [
      describeBlog(blog),
      t.summary(summary.publishedCount, summary.draftCount),
      preflight.counts(added, updated, diff.deleted.length, scan.articles.length - added - updated)
    ],
    sections: [{ title: t.deletedArticles, items: diff.deleted }],
    confirmLabel: t.confirmLabel
  };
}
function publishNoteConfirmRequest(article, blog) {
  const t = getTranslations().publish.partial.confirm;
  return {
    title: t.title,
    paragraphs: [
      describeBlog(blog),
      t.summary(article.title, article.path),
      ...article.draft ? [t.draftNote] : [],
      t.note
    ],
    confirmLabel: t.confirmLabel
  };
}
function anotherDeviceRequest(title) {
  const t = getTranslations().publish;
  return {
    title,
    paragraphs: [t.partial.anotherDevice.detail],
    confirmLabel: t.partial.anotherDevice.confirmLabel
  };
}
async function resolveVaultId(deps, source) {
  const t = getTranslations().publish;
  const local = deps.settings().vaultId;
  if (source.kind !== "obsidian") {
    if (local !== null) return local;
    const created = deps.newVaultId();
    await deps.updateSettings({ vaultId: created });
    return created;
  }
  if (local === source.vaultId) return local;
  if (local === null) {
    const ok2 = await deps.ui.confirm({
      title: t.sameVault.title,
      paragraphs: [t.sameVault.serverContentRoot(quoteContentRoot(source.contentRoot))],
      confirmLabel: t.sameVault.confirmLabel
    });
    if (!ok2) return null;
    await deps.updateSettings({ vaultId: source.vaultId });
    return source.vaultId;
  }
  const ok = await deps.ui.confirm({
    title: t.differentVault.title,
    paragraphs: [t.differentVault.intro, t.differentVault.warning],
    confirmLabel: t.differentVault.confirmLabel,
    danger: true
  });
  return ok ? local : null;
}
async function confirmContentRootChange(deps, source, contentRoot) {
  if (source.kind !== "obsidian" || source.contentRoot === contentRoot) return true;
  const t = getTranslations().publish.contentRootChange;
  return deps.ui.confirm({
    title: t.title,
    paragraphs: [
      t.detail(quoteContentRoot(source.contentRoot), quoteContentRoot(contentRoot)),
      t.warning
    ],
    confirmLabel: t.confirmLabel,
    danger: true
  });
}
function overwriteRequest(diff, title) {
  const t = getTranslations().publish.overwrite;
  return {
    title,
    paragraphs: [t.warning],
    sections: [
      { title: t.added(diff.added.length), items: diff.added },
      { title: t.updated(diff.updated.length), items: diff.updated },
      { title: t.deleted(diff.deleted.length), items: diff.deleted }
    ],
    confirmLabel: t.confirmLabel,
    danger: true
  };
}
async function push(deps, scan, options) {
  const start = (base) => runPush(pushDeps(deps, scan, options.blog), {
    manifest: buildSyncManifest({
      vaultId: options.vaultId,
      contentRoot: scan.contentRoot,
      baseRevision: base,
      mode: options.mode,
      entries: scan.entries
    }),
    manifestHash: scan.manifestHash,
    requireConfirmation: options.requireConfirmation
  });
  try {
    return await start(options.baseRevision);
  } catch (error) {
    if (!(error instanceof NekoteApiError) || error.code !== "revision_conflict") throw error;
    const applied = await deps.client.getAppliedManifest();
    if (!await options.confirmConflict(applied)) {
      return { status: "cancelled" };
    }
    return await start(applied.appliedRevision);
  }
}
function pushDeps(deps, scan, blog) {
  let announceStart = scan !== null;
  let announceRetry = scan === null;
  return {
    client: deps.client,
    loadBlob: (sha2562) => {
      if (scan === null) throw new Error("Nothing to send.");
      return scan.loadBlob(sha2562);
    },
    confirm: (begin) => deps.ui.confirm(preflightRequest(begin, scan, blog)),
    report: (progress) => {
      if (announceStart && (progress.phase === "upload" || progress.phase === "finalize")) {
        announceStart = false;
        const fileCount = progress.phase === "upload" ? progress.total ?? 0 : 0;
        deps.ui.notice(getTranslations().publish.started(fileCount), 3e3);
      } else if (announceRetry && progress.phase === "retry") {
        announceRetry = false;
        deps.ui.notice(getTranslations().publish.retryingPreviousPublish, 8e3);
      }
      deps.ui.progress(
        progress.message,
        progress.total === void 0 ? void 0 : `${progress.done ?? 0} / ${progress.total}`
      );
    },
    sleep: deps.sleep,
    onPushStarted: (begin) => {
      deps.secrets.setPendingPushId(begin.pushId);
    },
    signal: deps.signal
  };
}
function describeConfirmationReason(reason) {
  const t = getTranslations().publish.reasons;
  switch (reason) {
    case "source_switch":
      return t.sourceSwitch;
    case "content_root_changed":
      return t.contentRootChanged;
    case "large_delete":
      return t.largeDelete;
    case "large_change":
      return t.largeChange;
    case "large_upload":
      return t.largeUpload;
    default:
      return null;
  }
}
function preflightRequest(begin, scan, blog) {
  const t = getTranslations().publish.preflight;
  const partial = getTranslations().publish.partial;
  const { preflight } = begin;
  const sourceSwitch = preflight.confirmationReasons.includes("source_switch");
  const sections = [];
  if (scan !== null) {
    sections.push({
      title: t.articles(scan.summary.publishedCount, scan.summary.draftCount),
      items: scan.articles.map(
        (article) => `${article.draft ? t.draftPrefix : ""}${t.article(article.title, article.path)}`
      )
    });
  }
  return {
    title: preflight.initialConnect ? t.initialTitle : t.title,
    paragraphs: [
      ...blog === null ? [] : [describeBlog(blog)],
      ...preflight.confirmationReasons.flatMap((reason) => {
        const text = describeConfirmationReason(reason);
        return text === null ? [] : [text];
      }),
      // 部分反映は削除が起きない（`deletedCount`は常に0）ので、削除の行を出さない
      begin.mode === "partial" ? partial.preflightCounts(
        preflight.addedCount,
        preflight.updatedCount,
        preflight.unchangedCount
      ) : t.counts(
        preflight.addedCount,
        preflight.updatedCount,
        preflight.deletedCount,
        preflight.unchangedCount
      ),
      ...preflight.confirmationReasons.includes("large_upload") ? [t.filesToSend(preflight.missingBlobCount, formatBytes(preflight.missingBlobBytes))] : []
    ],
    sections,
    confirmLabel: sourceSwitch ? t.replaceLabel : t.confirmLabel,
    // 別ソースからの切替は削除件数にかかわらず、ブログの全記事を置き換える
    danger: sourceSwitch
  };
}
async function reportOutcome(deps, scan, outcome, context) {
  const t = getTranslations().publish;
  const articles = scan?.articles ?? [];
  const previous = scan === null ? t.report.previous : null;
  switch (outcome.status) {
    case "applied": {
      deps.secrets.clearPendingPushId();
      if (context.recordLastPush) {
        await deps.updateSettings({
          lastPush: {
            revision: outcome.revision,
            manifestHash: outcome.result.manifestHash,
            syncedAt: new Date(deps.now()).toISOString()
          }
        });
      }
      deps.ui.report({
        outcome: "applied",
        ...appliedSummary(outcome.result, previous !== null),
        ...previous && { nextStep: previous.retry },
        articles,
        samples: outcome.result.samples
      });
      return;
    }
    case "failed":
      deps.secrets.clearPendingPushId();
      deps.ui.report({
        outcome: "failed",
        headline: previous?.failed ?? t.report.failed,
        ...previous && { nextStep: previous.retry },
        paragraphs: [t.report.unchanged, ...describeCounts(outcome.result)],
        articles,
        samples: outcome.result.samples
      });
      return;
    case "applying":
      deps.ui.report({
        outcome: "applying",
        headline: previous?.applying ?? t.report.applying,
        paragraphs: [previous?.wait ?? t.report.applyingDetail],
        articles,
        samples: outcome.result?.samples
      });
      return;
    case "unconfirmed": {
      const rejected = outcome.error.code === "source_switch_pending" || outcome.error.code === "vault_in_use";
      const report = previous ?? t.report;
      deps.ui.report({
        outcome: rejected ? "failed" : "unconfirmed",
        headline: rejected ? report.failed : report.unconfirmed,
        paragraphs: [outcome.error.message],
        ...outcome.error.isRetryable && { nextStep: previous?.wait ?? t.report.applyingDetail },
        articles,
        samples: void 0
      });
      return;
    }
    case "cancelled":
      deps.ui.notice(t.cancelled);
  }
}
function appliedSummary(result, resumed) {
  const t = getTranslations().publish;
  const succeeded = result.counts?.succeeded ?? 0;
  const partial = result.mode === "partial";
  if ((result.counts?.failed ?? 0) > 0 || result.samples?.some((sample) => sample.kind === "error")) {
    const mixed = !partial && succeeded > 0;
    const report = resumed ? t.report.previous : t.report;
    return {
      headline: mixed ? report.someFailed : report.failed,
      paragraphs: describeCounts(result),
      hasArticleErrors: true
    };
  }
  if (resumed) {
    return {
      headline: partial ? t.report.previous.partialApplied : t.report.previous.applied,
      paragraphs: describeCounts(result)
    };
  }
  if (partial) return { headline: t.partial.reportApplied, paragraphs: [] };
  return {
    headline: succeeded > 0 ? t.report.appliedCount(succeeded) : t.report.applied,
    paragraphs: []
  };
}
function describeCounts(result) {
  if (result.mode === "partial") return [];
  const counts = result.counts;
  if (counts === void 0) return [];
  const t = getTranslations().publish.report.counts;
  const entries = Object.entries(t).flatMap(([key, label]) => {
    if (key === "succeeded" && result.state !== "succeeded") return [];
    const count = counts[key];
    return count === void 0 || count <= 0 ? [] : [label(count)];
  });
  return entries.length === 0 ? [] : [entries.join(" / ")];
}
function reportFailure(deps, error) {
  const t = getTranslations().publish;
  if (error instanceof ScanAbortedError || error instanceof PushModeMismatchError) {
    deps.ui.report({
      outcome: "failed",
      headline: t.report.stopped,
      paragraphs: [error.message, t.report.unchanged],
      articles: [],
      samples: void 0
    });
    return;
  }
  if (error instanceof PushUploadError) {
    deps.ui.report({
      outcome: "failed",
      headline: t.report.uploadStopped,
      paragraphs: [
        describeUploadFailure(error.cause),
        t.report.uploadProgress(error.uploaded, error.total),
        t.report.unchanged
      ],
      articles: [],
      samples: void 0
    });
    return;
  }
  if (error instanceof NekoteApiError) {
    deps.ui.notice(describeApiFailure(error), 1e4);
    return;
  }
  deps.ui.notice(t.unexpectedError, 1e4);
}
function describeUploadFailure(cause) {
  if (cause instanceof NekoteApiError || cause instanceof ScanAbortedError) return cause.message;
  return getTranslations().publish.unexpectedError;
}
function describeApiFailure(error) {
  const t = getTranslations().publish;
  if (error.code === "push_in_progress") return t.pushInProgress;
  if (error.code === "partial_push_not_allowed") return t.partial.notAllowed;
  return `Nekote Blog: ${error.message}`;
}
function describeBlog(blog) {
  return getTranslations().publish.blog(blog.title, blog.subdomain);
}
function describeContentRoot(contentRoot) {
  return contentRoot === "" ? getTranslations().publish.vaultRoot : contentRoot;
}
function quoteContentRoot(contentRoot) {
  const t = getTranslations().publish;
  return contentRoot === "" ? t.vaultRoot : t.quotedPath(contentRoot);
}

// src/settings/settings-tab.ts
var CONTENT_ROOT_NONE = "__none__";
var CONTENT_ROOT_VAULT = "__vault__";
var IMPORT_FOLDER_DEFAULT = "__default__";
var KEY_DEVICE_NAME = "deviceName";
var KEY_CONTENT_ROOT = "contentRoot";
var KEY_IMAGE_IMPORT_FOLDER = "imageImportFolder";
var KEY_AUTO_INSERT_FRONTMATTER = "autoInsertFrontmatter";
var KEY_API_ENVIRONMENT = "apiEnvironment";
var NekoteBlogSettingTab = class extends import_obsidian.PluginSettingTab {
  plugin;
  /** 認可の進行中だけ立つ。UIの再描画で作り直す */
  authorizationController = null;
  prompt = null;
  deviceName;
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.deviceName = plugin.defaultDeviceName();
  }
  getSettingDefinitions() {
    return [
      this.authorizationStartingGroup(),
      this.authorizationWaitingGroup(),
      this.disconnectedGroup(),
      this.connectedGroup(),
      this.contentGroup(),
      this.publishingGroup(),
      this.advancedGroup()
    ];
  }
  /**
   * controlの現在値を返す。基底実装は`plugin.settings`を直接読むが、
   * dropdownの番兵値へ変換する必要があるものと、設定に持たない`deviceName`があるためoverrideする
   */
  getControlValue(key) {
    switch (key) {
      case KEY_DEVICE_NAME:
        return this.deviceName;
      case KEY_CONTENT_ROOT:
        return toDropdownValue(this.plugin.settings.contentRoot);
      case KEY_IMAGE_IMPORT_FOLDER:
        return this.plugin.settings.imageImportFolder ?? IMPORT_FOLDER_DEFAULT;
      case KEY_AUTO_INSERT_FRONTMATTER:
        return this.plugin.settings.autoInsertFrontmatter;
      case KEY_API_ENVIRONMENT:
        return this.plugin.settings.apiEnvironment;
      default:
        return super.getControlValue(key);
    }
  }
  /**
   * controlの変更を保存する。基底実装は`plugin.settings`を直接書き換えて`saveData()`するため、
   * 保存を`updateSettings()`へ集約しているこのプラグインでは使えない
   */
  async setControlValue(key, value) {
    switch (key) {
      case KEY_DEVICE_NAME:
        this.deviceName = String(value);
        return;
      case KEY_CONTENT_ROOT:
        await this.plugin.updateSettings({ contentRoot: fromDropdownValue(String(value)) });
        this.update();
        return;
      case KEY_IMAGE_IMPORT_FOLDER: {
        const folder = String(value);
        await this.plugin.updateSettings({
          imageImportFolder: folder === IMPORT_FOLDER_DEFAULT ? null : folder
        });
        return;
      }
      case KEY_AUTO_INSERT_FRONTMATTER:
        await this.plugin.updateSettings({ autoInsertFrontmatter: value === true });
        return;
      case KEY_API_ENVIRONMENT:
        if (!isApiEnvironment(value)) return;
        await this.plugin.updateSettings({ apiEnvironment: value });
        this.update();
        return;
      default:
        await super.setControlValue(key, value);
    }
  }
  hide() {
    this.cancelAuthorization();
  }
  // --- 承認待ち -------------------------------------------------------------
  /**
   * 認可の開始直後（user code待ち）に出すグループ。
   * この間は接続以外のセクションを出さない
   */
  authorizationStartingGroup() {
    const t = getTranslations();
    return {
      type: "group",
      heading: t.settings.authorization.heading,
      visible: () => this.authorizationController !== null && this.prompt === null,
      items: [descriptionItem(t.settings.authorization.starting), this.cancelAuthorizationItem()]
    };
  }
  /** 承認待ちに出すグループ。user codeと承認ページへの導線を並べる */
  authorizationWaitingGroup() {
    const t = getTranslations();
    return {
      type: "group",
      heading: t.settings.authorization.heading,
      visible: () => this.prompt !== null,
      items: [
        descriptionItem(t.settings.authorization.checkCode),
        {
          name: "",
          render: (setting) => {
            setting.infoEl.empty();
            setting.infoEl.createDiv({
              cls: "nekote-blog-user-code",
              text: this.prompt?.userCode ?? ""
            });
          }
        },
        {
          name: t.settings.authorization.approvalPage,
          desc: this.prompt?.verificationUri ?? "",
          render: (setting) => {
            setting.addButton(
              (button) => button.setButtonText(t.settings.authorization.openAgain).onClick(() => {
                const prompt = this.prompt;
                if (prompt !== null) this.plugin.openExternal(prompt.verificationUriComplete);
              })
            );
          }
        },
        this.cancelAuthorizationItem()
      ]
    };
  }
  /** 認可を中止する行。開始直後と承認待ちの両方の末尾に置く */
  cancelAuthorizationItem() {
    const t = getTranslations();
    return {
      name: "",
      render: (setting) => {
        setting.addButton(
          (button) => button.setButtonText(t.settings.authorization.cancel).onClick(() => {
            this.cancelAuthorization();
            this.update();
          })
        );
      }
    };
  }
  // --- 接続 -----------------------------------------------------------------
  /** 未接続のときに出すグループ。端末名を入れて接続を始める */
  disconnectedGroup() {
    const t = getTranslations();
    return {
      type: "group",
      heading: t.settings.connection.heading,
      visible: () => !this.isAuthorizing() && !this.plugin.connection.isConnected(),
      items: [
        descriptionItem(t.settings.connection.intro),
        {
          name: t.settings.connection.deviceName,
          desc: t.settings.connection.deviceNameDesc,
          control: { type: "text", key: KEY_DEVICE_NAME, placeholder: "Obsidian" }
        },
        {
          name: t.settings.connection.connect,
          desc: t.settings.connection.connectDesc,
          render: (setting) => {
            setting.addButton(
              (button) => button.setButtonText(t.settings.connection.connectButton).setCta().onClick(() => {
                void this.startAuthorization();
              })
            );
          }
        }
      ]
    };
  }
  /** 接続中に出すグループ。接続先の確認・接続状態の確認・接続解除を並べる */
  connectedGroup() {
    const t = getTranslations();
    const hint = this.plugin.settings.connection;
    return {
      type: "group",
      heading: t.settings.connection.heading,
      visible: () => !this.isAuthorizing() && this.plugin.connection.isConnected(),
      items: [
        {
          name: t.settings.connection.connectedBlog,
          desc: hint === null ? t.settings.connection.connectedBlogUnknown : t.settings.connection.blog(hint.blog.title, hint.blog.subdomain)
        },
        {
          name: t.settings.connection.thisDevice,
          desc: hint === null ? t.settings.connection.thisDeviceUnknown : hint.device.name
        },
        {
          name: t.settings.connection.checkStatus,
          desc: t.settings.connection.checkStatusDesc,
          render: (setting) => {
            setting.addButton(
              (button) => button.setButtonText(t.settings.connection.checkStatusButton).onClick(() => {
                void this.checkConnection();
              })
            );
          }
        },
        {
          name: t.settings.connection.disconnect,
          desc: t.settings.connection.disconnectDesc,
          render: (setting) => {
            setting.addButton(
              (button) => button.setButtonText(t.settings.connection.disconnectButton).setDestructive().onClick(() => {
                void this.disconnect();
              })
            );
          }
        }
      ]
    };
  }
  // --- 記事 -----------------------------------------------------------------
  contentGroup() {
    const t = getTranslations();
    return {
      type: "group",
      heading: t.settings.content.heading,
      visible: () => !this.isAuthorizing(),
      items: [
        {
          name: t.settings.content.contentRoot,
          desc: t.settings.content.contentRootDesc,
          control: {
            type: "dropdown",
            key: KEY_CONTENT_ROOT,
            options: this.contentRootOptions()
          }
        },
        {
          name: t.settings.content.imageImportFolder,
          desc: t.settings.content.imageImportFolderDesc,
          control: {
            type: "dropdown",
            key: KEY_IMAGE_IMPORT_FOLDER,
            options: this.imageImportFolderOptions()
          }
        },
        {
          name: t.settings.content.autoInsertFrontmatter,
          desc: t.settings.content.autoInsertFrontmatterDesc,
          control: { type: "toggle", key: KEY_AUTO_INSERT_FRONTMATTER }
        }
      ]
    };
  }
  /** コンテンツルートの選択肢 */
  contentRootOptions() {
    const t = getTranslations();
    const options = {
      [CONTENT_ROOT_NONE]: t.settings.content.contentRootNotSelected,
      [CONTENT_ROOT_VAULT]: describeContentRoot("")
    };
    const folders = this.plugin.folderPaths().filter((path) => path !== "");
    const current = this.plugin.settings.contentRoot;
    if (current !== null && current !== "" && !folders.includes(current)) {
      options[current] = t.settings.content.folderNotFound(current);
    }
    for (const path of folders) options[path] = path;
    return options;
  }
  /** 画像の取り込み先の選択肢 */
  imageImportFolderOptions() {
    const t = getTranslations();
    const options = {
      [IMPORT_FOLDER_DEFAULT]: t.settings.content.imageImportFolderDefault
    };
    const folders = this.plugin.folderPaths().filter((path) => path !== "");
    const current = this.plugin.settings.imageImportFolder;
    if (current !== null && !folders.includes(current)) {
      options[current] = t.settings.content.folderNotFound(current);
    }
    for (const path of folders) options[path] = path;
    return options;
  }
  // --- 公開 -----------------------------------------------------------------
  publishingGroup() {
    const t = getTranslations();
    const lastPush = this.plugin.settings.lastPush;
    return {
      type: "group",
      heading: t.settings.publishing.heading,
      visible: () => !this.isAuthorizing(),
      items: [
        {
          name: t.settings.publishing.lastPublish,
          desc: lastPush === null ? t.settings.publishing.lastPublishNever : t.settings.publishing.lastPublishAt(
            formatDateTime(lastPush.syncedAt),
            lastPush.revision
          )
        },
        {
          name: t.settings.publishing.publish,
          desc: t.settings.publishing.publishDesc,
          render: (setting) => {
            setting.addButton(
              (button) => button.setButtonText(t.settings.publishing.publishButton).setCta().setDisabled(
                !this.plugin.connection.isConnected() || this.plugin.settings.contentRoot === null
              ).onClick(() => {
                void this.plugin.publish({ kind: "all" });
              })
            );
          }
        }
      ]
    };
  }
  // --- 詳細設定 -------------------------------------------------------------
  advancedGroup() {
    const t = getTranslations();
    return {
      type: "group",
      heading: t.settings.advanced.heading,
      // 開発者専用（`data.json`へ`"devMode": true`を手書きした端末だけ）。
      // 配布ユーザーにstagingの選択肢を見せない。詳細セクションは今これしか無いので丸ごと隠す
      visible: () => this.plugin.settings.devMode && !this.isAuthorizing(),
      items: [
        {
          name: t.settings.advanced.server,
          desc: this.plugin.connection.isConnected() ? t.settings.advanced.serverLocked : API_BASE_URLS[this.plugin.settings.apiEnvironment],
          control: {
            type: "dropdown",
            key: KEY_API_ENVIRONMENT,
            options: {
              production: t.settings.advanced.production,
              staging: t.settings.advanced.staging
            },
            disabled: () => this.plugin.connection.isConnected()
          }
        }
      ]
    };
  }
  // --- 操作 -----------------------------------------------------------------
  /** 認可の進行中（開始直後・承認待ちのどちらか） */
  isAuthorizing() {
    return this.authorizationController !== null || this.prompt !== null;
  }
  async startAuthorization() {
    if (this.authorizationController !== null) return;
    const deviceName = this.deviceName.trim() || this.plugin.defaultDeviceName();
    const controller = new AbortController();
    this.authorizationController = controller;
    this.update();
    try {
      const result = await this.plugin.connection.connect({
        deviceName,
        signal: controller.signal,
        onPrompt: (prompt) => {
          this.prompt = prompt;
          this.plugin.openExternal(prompt.verificationUriComplete);
          this.update();
        }
      });
      const t = getTranslations();
      switch (result.status) {
        case "approved":
          new import_obsidian.Notice(t.settings.notices.connected(result.blog.title));
          break;
        case "denied":
          new import_obsidian.Notice(t.settings.notices.denied);
          break;
        case "expired":
          new import_obsidian.Notice(t.settings.notices.expired);
          break;
        case "cancelled":
          break;
      }
    } catch (error) {
      notifyError(error);
    } finally {
      if (this.authorizationController === controller) {
        this.authorizationController = null;
      }
      this.prompt = null;
      this.update();
    }
  }
  cancelAuthorization() {
    this.authorizationController?.abort();
    this.authorizationController = null;
    this.prompt = null;
  }
  /**
   * サーバーへ問い合わせて接続状態をNoticeで出す。結果は画面に持たない
   * （開き直しや再起動のたびに古くなり、「未確認」という状態を抱えることになるため）
   */
  async checkConnection() {
    try {
      const connection = await this.plugin.connection.fetchConnection();
      new import_obsidian.Notice(describeConnection(connection), 1e4);
      this.update();
    } catch (error) {
      if (error instanceof NekoteApiError && error.isUnauthorized) {
        new import_obsidian.Notice(getTranslations().settings.status.unauthorized, 1e4);
        return;
      }
      notifyError(error);
    }
  }
  async disconnect() {
    const result = await this.plugin.connection.disconnect();
    const t = getTranslations();
    if (result.revokedOnServer) {
      new import_obsidian.Notice(t.settings.notices.disconnected);
    } else {
      new import_obsidian.Notice(
        t.settings.notices.disconnectedButNotRevoked(
          result.reason ?? t.settings.notices.unknownReason
        ),
        1e4
      );
    }
    this.update();
  }
};
function descriptionItem(text) {
  return {
    name: "",
    render: (setting) => {
      setting.infoEl.empty();
      setting.infoEl.createEl("p", { cls: "nekote-blog-description", text });
    }
  };
}
function toDropdownValue(contentRoot) {
  if (contentRoot === null) return CONTENT_ROOT_NONE;
  return contentRoot === "" ? CONTENT_ROOT_VAULT : contentRoot;
}
function fromDropdownValue(value) {
  if (value === CONTENT_ROOT_NONE) return null;
  return value === CONTENT_ROOT_VAULT ? "" : value;
}
function formatDateTime(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleString();
}
function describeConnection(connection) {
  const t = getTranslations().settings.status;
  switch (connection.source.kind) {
    case "none":
      return t.noSource;
    case "other":
      return t.otherSource(connection.source.type);
    case "obsidian":
      return t.obsidianSource(
        connection.source.appliedRevision,
        quoteContentRoot(connection.source.contentRoot)
      );
  }
}
function notifyError(error) {
  const message = error instanceof NekoteApiError ? error.message : getTranslations().settings.notices.unexpectedError;
  new import_obsidian.Notice(`Nekote Blog: ${message}`, 1e4);
}

// src/storage/plugin-data.ts
var DEFAULT_SETTINGS = {
  apiEnvironment: DEFAULT_API_ENVIRONMENT,
  devMode: false,
  connection: null,
  vaultId: null,
  contentRoot: null,
  autoInsertFrontmatter: true,
  imageImportFolder: null,
  lastPush: null
};
var VAULT_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;
function parsePluginSettings(raw) {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ...DEFAULT_SETTINGS };
  }
  const input = raw;
  return {
    apiEnvironment: isApiEnvironment(input.apiEnvironment) ? input.apiEnvironment : DEFAULT_API_ENVIRONMENT,
    devMode: input.devMode === true,
    connection: parseConnectionHint(input.connection),
    vaultId: typeof input.vaultId === "string" && VAULT_ID_PATTERN.test(input.vaultId) ? input.vaultId : null,
    contentRoot: typeof input.contentRoot === "string" && isCanonicalContentRoot(input.contentRoot) ? input.contentRoot : null,
    // 既定trueなので、明示的なfalseだけを尊重する（壊れた値は既定値へ倒す）
    autoInsertFrontmatter: input.autoInsertFrontmatter !== false,
    imageImportFolder: typeof input.imageImportFolder === "string" && isCanonicalPath(input.imageImportFolder) ? input.imageImportFolder : null,
    lastPush: parseLastPush(input.lastPush)
  };
}
function serializePluginSettings(settings) {
  return {
    apiEnvironment: settings.apiEnvironment,
    devMode: settings.devMode,
    connection: settings.connection === null ? null : {
      blog: { ...settings.connection.blog },
      device: { ...settings.connection.device }
    },
    vaultId: settings.vaultId,
    contentRoot: settings.contentRoot,
    autoInsertFrontmatter: settings.autoInsertFrontmatter,
    imageImportFolder: settings.imageImportFolder,
    lastPush: settings.lastPush === null ? null : { ...settings.lastPush }
  };
}
function parseLastPush(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const { revision, manifestHash: manifestHash2, syncedAt } = value;
  if (typeof revision !== "number" || !Number.isSafeInteger(revision) || revision < 0) return null;
  if (typeof manifestHash2 !== "string" || typeof syncedAt !== "string") return null;
  return { revision, manifestHash: manifestHash2, syncedAt };
}
function parseConnectionHint(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const { blog, device } = value;
  const parsedBlog = parseBlog(blog);
  const parsedDevice = parseDevice(device);
  if (parsedBlog === null || parsedDevice === null) return null;
  return { blog: parsedBlog, device: parsedDevice };
}
function parseBlog(value) {
  if (typeof value !== "object" || value === null) return null;
  const { id, title, subdomain } = value;
  if (typeof id !== "string" || typeof title !== "string" || typeof subdomain !== "string") {
    return null;
  }
  return { id, title, subdomain };
}
function parseDevice(value) {
  if (typeof value !== "object" || value === null) return null;
  const { id, name } = value;
  if (typeof id !== "string" || typeof name !== "string") return null;
  return { id, name };
}

// src/storage/secrets.ts
var SECRET_IDS = {
  /** 端末トークン。1ブログ・`obsidian:push`権限だけを持つopaque token */
  pushToken: "nekote-blog-push-token",
  /** 端末認可の処理中だけ持つPKCE相当のverifier */
  codeVerifier: "nekote-blog-code-verifier",
  /** 端末認可の処理中だけ持つdevice code */
  deviceCode: "nekote-blog-device-code",
  /** 中断したPushの再開に使うpushId（vault走査・反映はPlugin PR2） */
  pendingPushId: "nekote-blog-pending-push-id"
};
var SecretStore = class {
  storage;
  constructor(storage) {
    this.storage = storage;
  }
  getPushToken() {
    return this.read(SECRET_IDS.pushToken);
  }
  setPushToken(token) {
    this.storage.setSecret(SECRET_IDS.pushToken, token);
  }
  clearPushToken() {
    this.clear(SECRET_IDS.pushToken);
  }
  /** 端末認可の処理中だけ持つ値。承認・拒否・中断のいずれでも消す */
  getPendingAuthorization() {
    const codeVerifier = this.read(SECRET_IDS.codeVerifier);
    const deviceCode = this.read(SECRET_IDS.deviceCode);
    if (codeVerifier === null || deviceCode === null) return null;
    return { codeVerifier, deviceCode };
  }
  setPendingAuthorization(value) {
    this.storage.setSecret(SECRET_IDS.codeVerifier, value.codeVerifier);
    this.storage.setSecret(SECRET_IDS.deviceCode, value.deviceCode);
  }
  clearPendingAuthorization() {
    this.clear(SECRET_IDS.codeVerifier);
    this.clear(SECRET_IDS.deviceCode);
  }
  getPendingPushId() {
    return this.read(SECRET_IDS.pendingPushId);
  }
  setPendingPushId(pushId) {
    this.storage.setSecret(SECRET_IDS.pendingPushId, pushId);
  }
  clearPendingPushId() {
    this.clear(SECRET_IDS.pendingPushId);
  }
  read(id) {
    const value = this.storage.getSecret(id);
    return value === null || value === "" ? null : value;
  }
  clear(id) {
    this.storage.setSecret(id, "");
  }
};

// src/ui/frontmatter-image-modal.ts
var import_obsidian2 = require("obsidian");
var FrontmatterImageModal = class extends import_obsidian2.FuzzySuggestModal {
  note;
  key;
  /** 取り込んだ画像の保存先フォルダ（vaultルート相対。既定はコンテンツルート直下の`assets`） */
  importFolder;
  constructor(app, note, key, importFolder) {
    super(app);
    this.note = note;
    this.key = key;
    this.importFolder = importFolder;
    this.setPlaceholder(getTranslations().imageModal[key].placeholder);
  }
  getItems() {
    const images = this.app.vault.getFiles().filter((file) => classifyAssetPath(file.path) === "image").sort((a, b) => a.path.localeCompare(b.path));
    return [{ kind: "import" }, ...images.map((file) => ({ kind: "asset", file }))];
  }
  getItemText(item) {
    return item.kind === "import" ? getTranslations().imageModal.importItem : item.file.path;
  }
  onChooseItem(item) {
    if (item.kind === "import") {
      void this.importThenApply();
    } else {
      void this.applyAsset(item.file);
    }
  }
  /** 選んだ画像をノート起点の相対pathとしてfrontmatterへ書き込む */
  async applyAsset(asset) {
    const value = encodePathForMarkdownUrl(
      relativePathFrom(normalizeVaultPath(this.note.path), normalizeVaultPath(asset.path))
    );
    try {
      await this.app.fileManager.processFrontMatter(
        this.note,
        (frontmatter) => {
          frontmatter[this.key] = value;
        }
      );
    } catch {
      new import_obsidian2.Notice(getTranslations().imageModal[this.key].failed);
      return;
    }
    new import_obsidian2.Notice(getTranslations().imageModal[this.key].applied);
  }
  async importThenApply() {
    const picked = await pickLocalImage();
    if (picked === null) return;
    if (classifyAssetPath(picked.name) !== "image") {
      new import_obsidian2.Notice(getTranslations().imageModal.unsupportedFormat);
      return;
    }
    try {
      await ensureFolder(this.app.vault, this.importFolder);
      const path = availableAssetPath(this.app.vault, this.importFolder, picked.name);
      const created = await this.app.vault.createBinary(path, picked.data);
      await this.applyAsset(created);
    } catch {
      new import_obsidian2.Notice(getTranslations().imageModal.importFailed);
    }
  }
};
async function ensureFolder(vault, folder) {
  if (folder === "") return;
  let current = "";
  for (const segment of folder.split("/")) {
    current = current === "" ? segment : `${current}/${segment}`;
    if (vault.getFolderByPath(current) === null) {
      await vault.createFolder(current);
    }
  }
}
function availableAssetPath(vault, folder, rawName) {
  const name = rawName.normalize("NFC");
  const dot = name.lastIndexOf(".");
  const base = dot <= 0 ? name : name.slice(0, dot);
  const extension = dot <= 0 ? "" : name.slice(dot);
  for (let sequence = 0; ; sequence++) {
    const candidate = sequence === 0 ? name : `${base} ${sequence}${extension}`;
    const path = folder === "" ? candidate : `${folder}/${candidate}`;
    if (vault.getAbstractFileByPath(path) === null) return path;
  }
}
function pickLocalImage() {
  return new Promise((resolve) => {
    const input = createEl("input");
    input.type = "file";
    input.accept = ".png,.jpg,.jpeg,.gif,.webp,.avif,image/png,image/jpeg,image/gif,image/webp,image/avif";
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (file === void 0) {
        resolve(null);
        return;
      }
      void file.arrayBuffer().then((data) => resolve({ name: file.name, data }));
    });
    input.addEventListener("cancel", () => resolve(null));
    input.click();
  });
}

// src/ui/icons.ts
var NEKOTE_BLOG_ICON_ID = "nekote-blog-logo";
var NEKOTE_BLOG_ICON_SVG = '<g transform="scale(0.25)"><path fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" d="M63.67 367.85 C87 327.79 89.86 279.01 71.37 236.51 C70.43 234.35 69.44 232.21 68.39 230.1 C56.94 206.94 56 179.98 65.81 156.08 C67.94 150.88 67.19 144.94 63.83 140.44 C60.81 136.4 56.06 134.01 51.01 134.01 C44.64 134.01 38.54 131.48 34.04 126.98 C29.54 122.48 27.01 116.37 27.01 110.01 C32.03 105.4 35.45 99.31 36.76 92.62 C39.74 77.52 51.11 65.47 66.01 61.62 C68.59 60.95 70.87 59.45 72.5 57.35 C74.13 55.25 75.01 52.66 75.01 50 L75.01 22 C92.15 27.9 106.43 40.04 115.01 56 C133.54 71.55 144.04 94.66 143.57 118.85 C143.12 141.85 155.05 163.32 174.81 175.09 C220.37 202.22 242.72 256.04 229.78 307.47 C221.22 341.14 198.6 378 157.86 378 C139.85 378 123.22 369.99 114.21 357 C105.2 344.01 105.21 327.99 114.21 315 C123.21 302.01 139.85 294 157.86 294 C186.96 294 216.535 315 245.31625 336 C272.70183 355.98166 299.33216 378 324 378 C352.44266 378 375.5 354.15352 375.5 324.73739 C375.5 317.04616 373.88941 309.44617 370.77896 302.46" /><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M362.55977 306.1189 C356.91747 293.4292 351.42747 284.9865 341.58367 277.9795 C321.53767 263.7124 312.45257 251.2296 315.98157 240.1494 C316.53957 238.3969 316.04837 237.028 314.50807 236.0427 C290.82517 220.8853 280.77337 202.9987 284.78037 182.3846 C288.21497 164.7153 303.26577 155.4163 321.91677 159.0416 C354.31047 165.3383 369.55437 191.732 374.62797 223.2797 C379.52927 253.7752 372.61727 284.4601 378.99817 298.8011Z M355.38367 270.923 C357.13467 272.676 357.71797 272.3479 357.13357 269.9388 C350.30147 241.7778 338.68937 214.2565 327.64557 202.9413 C322.12357 197.2837 330.48857 188.3151 336.52047 193.9699 C349.44547 206.0888 357.98167 227.6843 363.49097 249.1296 C362.19327 208.638 346.92177 177.1455 319.43617 171.8028 C307.65667 169.5131 299.44967 175.0488 297.54157 184.8651 C294.48857 200.5711 305.36927 217.9669 332.69157 229.3901 C339.28627 232.1491 339.31817 239.8466 332.36517 241.5512 C319.52857 244.6997 340.71687 256.2346 355.38367 270.923Z" /></g>';

// src/ui/properties-actions.ts
var import_obsidian3 = require("obsidian");
var ROW_CLASS = "nekote-blog-property-actions";
var BUTTON_KEYS = ["thumbnail", "cover"];
function buttonLabel(key) {
  const t = getTranslations().commands;
  return key === "thumbnail" ? t.pickThumbnail : t.pickCover;
}
var PropertiesActions = class {
  openImagePicker;
  observers = /* @__PURE__ */ new Map();
  scheduled = /* @__PURE__ */ new Set();
  constructor(openImagePicker) {
    this.openImagePicker = openImagePicker;
  }
  /** viewを同期する。公開対象ノートならボタン行を注入し、そうでなければ外す */
  sync(view, isPublishTarget) {
    if (!isPublishTarget) {
      this.detach(view);
      return;
    }
    if (!this.observers.has(view)) {
      const observer = new MutationObserver((mutations) => {
        if (mutations.every(isInsideEditorContent)) return;
        this.schedule(view);
      });
      observer.observe(view.containerEl, { childList: true, subtree: true });
      this.observers.set(view, observer);
    }
    this.inject(view);
  }
  /** viewから注入と監視を外す（view閉鎖・公開対象外への変化時） */
  detach(view) {
    this.observers.get(view)?.disconnect();
    this.observers.delete(view);
    this.scheduled.delete(view);
    for (const row of view.containerEl.findAll(`.${ROW_CLASS}`)) row.remove();
  }
  /** プラグイン無効化時の後始末。全viewから注入と監視を外す */
  dispose() {
    for (const view of [...this.observers.keys()]) this.detach(view);
  }
  schedule(view) {
    if (this.scheduled.has(view)) return;
    this.scheduled.add(view);
    view.containerEl.win.requestAnimationFrame(() => {
      this.scheduled.delete(view);
      if (this.observers.has(view)) this.inject(view);
    });
  }
  inject(view) {
    for (const container of view.containerEl.findAll(".metadata-container")) {
      if (container.find(`.${ROW_CLASS}`) !== null) continue;
      this.buildRow(container.createDiv({ cls: ROW_CLASS }), view);
    }
  }
  buildRow(row, view) {
    for (const key of BUTTON_KEYS) {
      const button = row.createEl("button", { cls: "nekote-blog-property-action", type: "button" });
      (0, import_obsidian3.setIcon)(button.createSpan(), "image");
      button.appendText(buttonLabel(key));
      button.addEventListener("click", () => {
        const file = view.file;
        if (file !== null) this.openImagePicker(file, key);
      });
    }
  }
};
function isInsideEditorContent(mutation) {
  const target = mutation.target;
  return target.instanceOf(Element) && target.closest(".cm-content") !== null;
}

// src/ui/publish-ui.ts
var import_obsidian6 = require("obsidian");

// src/ui/confirm-modal.ts
var import_obsidian4 = require("obsidian");

// src/ui/truncated-list.ts
function appendTruncatedItems(list, items, limit, renderItem) {
  for (const item of items.slice(0, limit)) renderItem(item);
  if (items.length > limit) {
    list.createEl("li", {
      cls: "nekote-blog-description",
      text: getTranslations().list.andMore(items.length - limit)
    });
  }
}

// src/ui/confirm-modal.ts
var MAX_LISTED_ITEMS = 20;
var ConfirmModal = class extends import_obsidian4.Modal {
  request;
  resolve;
  confirmed = false;
  constructor(app, request, resolve) {
    super(app);
    this.request = request;
    this.resolve = resolve;
  }
  onOpen() {
    this.setTitle(this.request.title);
    const { contentEl } = this;
    for (const paragraph of this.request.paragraphs) {
      contentEl.createEl("p", { text: paragraph });
    }
    for (const section of this.request.sections ?? []) {
      if (section.items.length === 0) continue;
      const details = contentEl.createEl("details", { cls: "nekote-blog-section" });
      details.createEl("summary", { text: section.title });
      const list = details.createEl("ul", { cls: "nekote-blog-list" });
      appendTruncatedItems(list, section.items, MAX_LISTED_ITEMS, (item) => {
        list.createEl("li", { text: item });
      });
    }
    new import_obsidian4.Setting(contentEl).addButton(
      (button) => button.setButtonText(getTranslations().confirmModal.cancel).onClick(() => {
        this.close();
      })
    ).addButton((button) => {
      button.setButtonText(this.request.confirmLabel).onClick(() => {
        this.confirmed = true;
        this.close();
      });
      if (this.request.danger === true) button.setDestructive();
      else button.setCta();
    });
  }
  onClose() {
    this.contentEl.empty();
    this.resolve(this.confirmed);
  }
};
function confirmWithModal(app, request) {
  return new Promise((resolve) => {
    new ConfirmModal(app, request, resolve).open();
  });
}

// src/ui/report-modal.ts
var import_obsidian5 = require("obsidian");
var MAX_LISTED_ITEMS2 = 30;
var ReportModal = class extends import_obsidian5.Modal {
  report;
  constructor(app, report) {
    super(app);
    this.report = report;
  }
  onOpen() {
    const t = getTranslations().reportModal;
    this.setTitle(this.report.headline);
    const { contentEl } = this;
    for (const paragraph of this.report.paragraphs) {
      contentEl.createEl("p", { text: paragraph });
    }
    if (this.report.nextStep !== void 0) {
      contentEl.createEl("p", { text: this.report.nextStep });
    }
    const samples = this.report.samples ?? [];
    const errors = samples.filter((sample) => sample.kind === "error");
    const noteErrors = [];
    const conversions = [];
    for (const article of this.report.articles) {
      const messages = [];
      for (const { level, message } of article.issues) {
        if (level === "warning") {
          messages.push(message);
        } else if (!errors.some((error) => error.path === article.path && error.message === message)) {
          noteErrors.push({ path: article.path, message });
        }
      }
      if (messages.length > 0) conversions.push({ article, messages });
    }
    appendMessages(contentEl, t.errors, errors, "nekote-blog-issue-error");
    appendMessages(contentEl, t.noteErrors, noteErrors, "nekote-blog-issue-error");
    appendMessages(
      contentEl,
      t.warnings,
      samples.filter((sample) => sample.kind === "warning")
    );
    if (conversions.length === 0) return;
    contentEl.createEl("p", { text: t.conversions(conversions.length) });
    const list = contentEl.createEl("ul", { cls: "nekote-blog-conversions" });
    appendTruncatedItems(list, conversions, MAX_LISTED_ITEMS2, ({ article, messages }) => {
      const details = list.createEl("li").createEl("details", { cls: "nekote-blog-section" });
      details.createEl("summary", { text: t.article(article.title, messages.length) });
      details.createDiv({ cls: "nekote-blog-description", text: article.path });
      const issues = details.createEl("ul", { cls: "nekote-blog-list" });
      for (const message of messages) issues.createEl("li", { text: message });
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
function appendMessages(contentEl, title, messages, cls) {
  if (messages.length === 0) return;
  contentEl.createEl("h4", { cls, text: title });
  const list = contentEl.createEl("ul", { cls: "nekote-blog-list" });
  appendTruncatedItems(list, messages, MAX_LISTED_ITEMS2, ({ path, message }) => {
    list.createEl("li", { text: path === void 0 ? message : `${path} \u2014 ${message}` });
  });
}
function showReportModal(app, report) {
  new ReportModal(app, report).open();
}

// src/ui/publish-ui.ts
function headline(message) {
  return `Nekote Blog: ${message}`;
}
function noticeMessage(message, detail) {
  if (detail === void 0) return headline(message);
  return createFragment((fragment) => {
    fragment.append(headline(message), createEl("br"), detail);
  });
}
function createPublishUi(app, statusBar) {
  const hideProgress = () => {
    statusBar.setText("");
    statusBar.hide();
  };
  return {
    confirm: (request) => {
      hideProgress();
      return confirmWithModal(app, request);
    },
    progress: (message, detail) => {
      statusBar.setText(
        detail === void 0 ? headline(message) : `${headline(message)} ${detail}`
      );
      statusBar.show();
    },
    notice: (message, durationMs) => {
      new import_obsidian6.Notice(message, durationMs);
    },
    report: (report) => {
      hideProgress();
      const quiet = report.outcome === "applied" && !report.hasArticleErrors && report.articles.every((article) => article.issues.length === 0) && (report.samples ?? []).length === 0;
      if (quiet) {
        new import_obsidian6.Notice(noticeMessage(report.headline, report.nextStep), 8e3);
        return;
      }
      showReportModal(app, report);
    },
    dispose: hideProgress
  };
}

// src/ui/publish-menu.ts
function addPublishItems(menu, section) {
  const { state, labels, note, all } = section;
  if (!state.connected) {
    menu.addItem((item) => item.setTitle(labels.notConnected).setIsLabel(true));
    return;
  }
  if (state.contentRoot === null) {
    menu.addItem((item) => item.setTitle(labels.contentRootNotSelected).setIsLabel(true));
    return;
  }
  if (note !== void 0) {
    menu.addItem(
      (item) => item.setTitle(note.title).setIcon("file-up").onClick(() => {
        note.onClick();
      })
    );
  }
  menu.addItem(
    (item) => item.setTitle(all.title).setIcon("upload").onClick(() => {
      all.onClick();
    })
  );
}

// src/vault/obsidian-gateway.ts
function toRef(file) {
  return {
    path: normalizeVaultPath(file.path),
    vaultPath: file.path,
    extension: file.extension.toLowerCase(),
    size: file.stat.size
  };
}
var ObsidianVaultGateway = class {
  app;
  constructor(app) {
    this.app = app;
  }
  listFiles() {
    return this.app.vault.getFiles().map(toRef);
  }
  listFolderPaths() {
    return this.app.vault.getAllFolders(true).map((folder) => normalizeVaultPath(folder.path));
  }
  /**
   * **`cachedRead()`は使わない。** 走査は全記事を1件ずつ読むだけで読み返さないため、
   * キャッシュへ載せるとvaultの大きさに比例してメモリを持ち続けることになる
   * （モバイルで大きなvaultを全件メモリへ載せない、が完了条件）
   */
  async readText(file) {
    return this.app.vault.read(this.resolve(file));
  }
  async readBinary(file) {
    return this.app.vault.readBinary(this.resolve(file));
  }
  resolveLinkpath(linkpath, sourcePath) {
    const file = this.app.metadataCache.getFirstLinkpathDest(linkpath, sourcePath);
    return file === null ? null : toRef(file);
  }
  /**
   * 走査の途中でファイルが消えた・リネームされた場合はここで例外になる。
   * 走査全体を失敗させ、消えたファイルを「削除」として送らないための境界
   */
  resolve(file) {
    const found = this.app.vault.getFileByPath(file.vaultPath);
    if (found === null) {
      throw new Error(getTranslations().vault.unreadableFile(file.path));
    }
    return found;
  }
};

// src/main.ts
var NekoteBlogPlugin = class extends import_obsidian7.Plugin {
  settings = { ...DEFAULT_SETTINGS };
  secrets;
  connection;
  client;
  vault;
  settingTab;
  /**
   * 設定画面のフォルダ一覧を作り直す。定義は`update()`のときだけ組み立てられ、
   * 設定画面を開き直しても作り直されない。フォルダの削除は子の分もまとめて来るので間引く
   */
  requestSettingTabUpdate = (0, import_obsidian7.debounce)(
    () => {
      this.settingTab.update();
    },
    300,
    true
  );
  /** 反映の実行中だけ立つ。二重実行を防ぎ、プラグイン無効化で中断する */
  publishing = null;
  /** 反映の進捗を出すステータスバーの項目。反映していない間は隠す */
  publishStatusBar;
  /** ノートヘッダーへ足した反映ボタン。`addAction`に削除APIが無いので自分で持つ */
  noteActions = /* @__PURE__ */ new Map();
  /** プロパティ欄の直下へDOM注入する画像選択ボタン行 */
  propertiesActions = new PropertiesActions((file, key) => {
    this.openImagePicker(file, key);
  });
  async onload() {
    setLanguageSource(() => (0, import_obsidian7.getLanguage)());
    this.settings = parsePluginSettings(await this.loadData());
    this.secrets = new SecretStore(this.app.secretStorage);
    this.secrets.clearPendingAuthorization();
    this.client = new NekoteApiClient({
      fetch: obsidianFetch,
      getBaseUrl: () => apiBaseUrl(this.settings.apiEnvironment),
      getToken: () => this.secrets.getPushToken()
    });
    this.vault = new ObsidianVaultGateway(this.app);
    this.connection = new ConnectionService({
      client: this.client,
      secrets: this.secrets,
      now: () => Date.now(),
      sleep: createSleep(),
      saveConnectionHint: (hint) => this.updateSettings({ connection: hint })
    });
    this.settingTab = new NekoteBlogSettingTab(this.app, this);
    this.addSettingTab(this.settingTab);
    const t = getTranslations();
    this.addCommand({
      id: "open-settings",
      name: t.commands.openSettings,
      callback: () => {
        this.openSettings();
      }
    });
    this.addCommand({
      id: "publish",
      name: t.commands.publish,
      callback: () => {
        void this.publish({ kind: "all" });
      }
    });
    this.addCommand({
      id: "publish-note",
      name: t.commands.publishNote,
      checkCallback: (checking) => this.runWithPublishTarget(checking, (file) => {
        void this.publish({ kind: "note", vaultPath: file.path });
      })
    });
    this.addCommand({
      id: "insert-frontmatter",
      name: t.commands.insertFrontmatter,
      checkCallback: (checking) => this.runWithPublishTarget(checking, (file) => {
        void this.insertFrontmatter(file);
      })
    });
    this.addCommand({
      id: "pick-thumbnail",
      name: t.commands.pickThumbnail,
      checkCallback: (checking) => this.runWithPublishTarget(checking, (file) => {
        this.openImagePicker(file, "thumbnail");
      })
    });
    this.addCommand({
      id: "pick-cover",
      name: t.commands.pickCover,
      checkCallback: (checking) => this.runWithPublishTarget(checking, (file) => {
        this.openImagePicker(file, "cover");
      })
    });
    this.publishStatusBar = this.addStatusBarItem();
    this.publishStatusBar.hide();
    (0, import_obsidian7.addIcon)(NEKOTE_BLOG_ICON_ID, NEKOTE_BLOG_ICON_SVG);
    this.addRibbonIcon(NEKOTE_BLOG_ICON_ID, "Nekote Blog", (evt) => {
      this.showRibbonMenu(evt);
    });
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        this.extendFileMenu(menu, file);
      })
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => {
        this.syncNoteActions();
      })
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => {
        this.syncNoteActions();
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        this.syncNoteActions();
        void this.insertFrontmatterForMovedNote(file, oldPath);
        this.refreshFolderOptions(file);
      })
    );
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(
        this.app.vault.on("create", (file) => {
          void this.insertFrontmatterForNewNote(file);
          this.refreshFolderOptions(file);
        })
      );
      this.registerEvent(
        this.app.vault.on("delete", (file) => {
          this.refreshFolderOptions(file);
        })
      );
      this.settingTab.update();
      this.syncNoteActions();
      this.registerTitlePropertyType();
    });
  }
  onunload() {
    (0, import_obsidian7.removeIcon)(NEKOTE_BLOG_ICON_ID);
    this.requestSettingTabUpdate.cancel();
    this.publishing?.abort();
    for (const action of this.noteActions.values()) action.remove();
    this.noteActions.clear();
    this.propertiesActions.dispose();
  }
  /**
   * vaultを走査してPushする。**同時に1つだけ**（走査中に別の走査が始まると、
   * 同じPush世代へ違うmanifestを送ることになる）。全量・部分でこのガードは共通。
   *
   * `scope`は**必須**。省略時を全量にすると、部分反映の導線での渡し忘れが
   * 型エラーではなく全量反映（他の記事の削除を含む）になる
   */
  async publish(scope) {
    const t = getTranslations();
    if (this.publishing !== null) {
      new import_obsidian7.Notice(t.notices.alreadyPublishing);
      return;
    }
    if (!this.connection.isConnected()) {
      new import_obsidian7.Notice(t.notices.connectFirst, 8e3);
      return;
    }
    const controller = new AbortController();
    this.publishing = controller;
    const ui = createPublishUi(this.app, this.publishStatusBar);
    const sleep = createSleep();
    try {
      await publish(
        {
          client: this.client,
          secrets: this.secrets,
          vault: this.vault,
          parseYaml: import_obsidian7.parseYaml,
          ui,
          settings: () => this.settings,
          updateSettings: (patch) => this.updateSettings(patch),
          sleep: (milliseconds) => sleep(milliseconds, controller.signal),
          now: () => Date.now(),
          newVaultId: () => randomBase64Url(16),
          signal: controller.signal
        },
        scope
      );
    } finally {
      ui.dispose();
      this.publishing = null;
    }
  }
  async updateSettings(patch) {
    this.settings = { ...this.settings, ...patch };
    await this.saveData(serializePluginSettings(this.settings));
    this.syncNoteActions();
  }
  // --- エディタまわりの導線 ---------------------------------------------------
  /** アクティブファイルが公開対象ノートのときだけコマンドを有効にする */
  runWithPublishTarget(checking, run) {
    const file = this.app.workspace.getActiveFile();
    if (file === null || !isPublishTargetVaultPath(file.path, this.settings.contentRoot)) {
      return false;
    }
    if (!checking) run(file);
    return true;
  }
  /** 公開対象フォルダに作られた空の新規ノートへfrontmatterのひな形を入れる */
  async insertFrontmatterForNewNote(file) {
    if (!this.settings.autoInsertFrontmatter) return;
    if (!(file instanceof import_obsidian7.TFile)) return;
    if (!isPublishTargetVaultPath(file.path, this.settings.contentRoot)) return;
    try {
      if ((await this.app.vault.read(file)).trim() !== "") return;
      await this.insertTemplate(file);
    } catch (error) {
      console.error("Nekote Blog: could not insert frontmatter automatically", error);
    }
  }
  /**
   * 公開対象の外から中へ移動・改名されたノートへひな形を入れる。
   * Obsidianの新規ノートはルート直下に作られやすく、あとから公開フォルダへ
   * 移す流れが基本になるため、`create`だけでは取りこぼす
   */
  async insertFrontmatterForMovedNote(file, oldPath) {
    if (!this.settings.autoInsertFrontmatter) return;
    if (!(file instanceof import_obsidian7.TFile)) return;
    if (!isPublishTargetVaultPath(file.path, this.settings.contentRoot)) return;
    if (isPublishTargetVaultPath(oldPath, this.settings.contentRoot)) return;
    try {
      await this.insertTemplateIfMissing(file);
    } catch (error) {
      console.error("Nekote Blog: could not insert frontmatter automatically", error);
    }
  }
  /** コマンドからの挿入。既存ノートにも使えるよう、欠けているキーだけ足す */
  async insertFrontmatter(file) {
    const t = getTranslations();
    try {
      const changed = await this.insertTemplateIfMissing(file);
      new import_obsidian7.Notice(changed ? t.notices.frontmatterInserted : t.notices.frontmatterAlreadyPresent);
    } catch {
      new import_obsidian7.Notice(t.notices.frontmatterInsertFailed);
    }
  }
  /**
   * 追加が必要なときだけ書き込む。`processFrontMatter()`はYAMLを再整形するため、
   * 全キーが揃っているファイルへは触れない
   */
  async insertTemplateIfMissing(file) {
    const { yaml } = splitNote(await this.app.vault.read(file));
    const existing = yaml === null ? {} : (0, import_obsidian7.parseYaml)(yaml);
    if (!needsFrontmatterTemplate(existing)) return false;
    return this.insertTemplate(file);
  }
  async insertTemplate(file) {
    let changed = false;
    await this.app.fileManager.processFrontMatter(file, (frontmatter) => {
      changed = applyFrontmatterTemplate(frontmatter, localIsoDate(/* @__PURE__ */ new Date()));
    });
    return changed;
  }
  openImagePicker(file, key) {
    new FrontmatterImageModal(this.app, file, key, this.imageImportFolder()).open();
  }
  /** 画像取り込みの保存先。未設定ならコンテンツルート直下の`assets` */
  imageImportFolder() {
    const custom = this.settings.imageImportFolder;
    if (custom !== null) return custom;
    const root = this.settings.contentRoot;
    return root === null || root === "" ? "assets" : `${root}/assets`;
  }
  /** 反映の入口メニューが見る状態。`publish()`が弾く条件と同じ */
  publishMenuState() {
    return { connected: this.connection.isConnected(), contentRoot: this.settings.contentRoot };
  }
  showRibbonMenu(evt) {
    const t = getTranslations();
    const menu = new import_obsidian7.Menu();
    addPublishItems(menu, {
      state: this.publishMenuState(),
      labels: t.publishMenu,
      all: {
        title: t.commands.publishToNekoteBlog,
        onClick: () => {
          void this.publish({ kind: "all" });
        }
      }
    });
    menu.addItem(
      (item) => item.setTitle(t.commands.openSettings).setIcon("settings").onClick(() => {
        this.openSettings();
      })
    );
    menu.addItem(
      (item) => item.setTitle(t.commands.openDashboard).setIcon("external-link").onClick(() => {
        this.openExternal(dashboardUrl(this.settings.apiEnvironment));
      })
    );
    menu.showAtMouseEvent(evt);
  }
  extendFileMenu(menu, file) {
    if (!(file instanceof import_obsidian7.TFile)) return;
    if (!isPublishTargetVaultPath(file.path, this.settings.contentRoot)) return;
    const t = getTranslations();
    addPublishItems(menu, {
      state: this.publishMenuState(),
      labels: {
        notConnected: t.publishMenu.fileMenuNotConnected,
        contentRootNotSelected: t.publishMenu.contentRootNotSelected
      },
      note: {
        title: t.commands.fileMenuPublishNote,
        onClick: () => {
          void this.publish({ kind: "note", vaultPath: file.path });
        }
      },
      all: {
        title: t.commands.publishToNekoteBlog,
        onClick: () => {
          void this.publish({ kind: "all" });
        }
      }
    });
    menu.addItem(
      (item) => item.setTitle(t.commands.fileMenuPickThumbnail).setIcon("image").onClick(() => {
        this.openImagePicker(file, "thumbnail");
      })
    );
    menu.addItem(
      (item) => item.setTitle(t.commands.fileMenuPickCover).setIcon("image").onClick(() => {
        this.openImagePicker(file, "cover");
      })
    );
  }
  /**
   * 開いているMarkdown viewへ反映ボタンとプロパティ欄のボタン行を行き渡らせ、
   * 公開対象ノートのときだけ見せる。
   * 閉じたviewの分はここで外す（プラグイン無効化時の後始末は`onunload`）
   */
  syncNoteActions() {
    const open = /* @__PURE__ */ new Set();
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const view = leaf.view;
      if (!(view instanceof import_obsidian7.MarkdownView)) continue;
      open.add(view);
      let action = this.noteActions.get(view);
      if (action === void 0) {
        action = view.addAction(NEKOTE_BLOG_ICON_ID, "Nekote Blog", (evt) => {
          this.showNoteMenu(evt, view);
        });
        this.noteActions.set(view, action);
      }
      const isTarget = view.file !== null && isPublishTargetVaultPath(view.file.path, this.settings.contentRoot);
      action.toggle(isTarget);
      this.propertiesActions.sync(view, isTarget);
    }
    for (const [view, action] of this.noteActions) {
      if (open.has(view)) continue;
      action.remove();
      this.noteActions.delete(view);
      this.propertiesActions.detach(view);
    }
  }
  /** ノートヘッダーのボタンから開くメニュー。開いているノートに効く操作を集める */
  showNoteMenu(evt, view) {
    const file = view.file;
    if (file === null) return;
    const t = getTranslations();
    const menu = new import_obsidian7.Menu();
    addPublishItems(menu, {
      state: this.publishMenuState(),
      labels: t.publishMenu,
      note: {
        title: t.commands.publishNote,
        onClick: () => {
          void this.publish({ kind: "note", vaultPath: file.path });
        }
      },
      all: {
        title: t.commands.publishToNekoteBlog,
        onClick: () => {
          void this.publish({ kind: "all" });
        }
      }
    });
    menu.addItem(
      (item) => item.setTitle(t.commands.pickThumbnail).setIcon("image").onClick(() => {
        this.openImagePicker(file, "thumbnail");
      })
    );
    menu.addItem(
      (item) => item.setTitle(t.commands.pickCover).setIcon("image").onClick(() => {
        this.openImagePicker(file, "cover");
      })
    );
    menu.addItem(
      (item) => item.setTitle(t.commands.insertFrontmatter).setIcon("list-plus").onClick(() => {
        void this.insertFrontmatter(file);
      })
    );
    menu.showAtMouseEvent(evt);
  }
  /**
   * `title`へtext型を登録し、プロパティ名の入力候補へ常に出す。
   * frontmatterテンプレートへ`title`は入れない方針のため、登録しないと候補に一切出ない
   * （Obsidianは「vault内で使用中」か「型登録済み」のプロパティだけを候補にする）。
   * 公開APIが無く内部API（`app.metadataTypeManager`）頼みなので、形が変わったら何もしない。
   * ユーザーが型を割り当て済みなら上書きしない
   */
  registerTitlePropertyType() {
    const internal = this.app.metadataTypeManager;
    if (typeof internal?.getAssignedWidget !== "function" || typeof internal.setType !== "function")
      return;
    if (internal.getAssignedWidget("title") !== null) return;
    internal.setType("title", "text").catch((error) => {
      console.error("Nekote Blog: could not register the type for the title property", error);
    });
  }
  /**
   * 設定画面を開く。公開APIが無く内部API（`app.setting`）頼みなので、
   * 形が変わって取れなくなったら操作の案内だけ出す
   */
  openSettings() {
    const internal = this.app.setting;
    if (typeof internal?.open !== "function" || typeof internal.openTabById !== "function") {
      new import_obsidian7.Notice(getTranslations().notices.openSettingsManually);
      return;
    }
    internal.open();
    internal.openTabById(this.manifest.id);
  }
  /** 承認画面と端末一覧に出す既定の端末名 */
  defaultDeviceName() {
    if (import_obsidian7.Platform.isIosApp) return "Obsidian (iOS)";
    if (import_obsidian7.Platform.isAndroidApp) return "Obsidian (Android)";
    if (import_obsidian7.Platform.isMobile) return "Obsidian (Mobile)";
    return "Obsidian (Desktop)";
  }
  /** vault内のフォルダ一覧（コンテンツルートの選択肢） */
  folderPaths() {
    return this.vault.listFolderPaths();
  }
  /** フォルダが増減・改名したら設定画面のフォルダ一覧を作り直す */
  refreshFolderOptions(file) {
    if (!(file instanceof import_obsidian7.TFolder)) return;
    this.requestSettingTabUpdate();
  }
  /** 承認ページを既定のブラウザで開く。Electronのshellは使わない（モバイル非対応） */
  openExternal(url) {
    window.open(url, "_blank");
  }
};
var obsidianFetch = async (request) => {
  const response = await (0, import_obsidian7.requestUrl)({
    url: request.url,
    method: request.method,
    headers: request.headers,
    ...request.contentType === void 0 ? {} : { contentType: request.contentType },
    ...request.body === void 0 ? {} : { body: request.body },
    throw: false
  });
  return { status: response.status, headers: response.headers, text: response.text };
};

/* nosourcemap */