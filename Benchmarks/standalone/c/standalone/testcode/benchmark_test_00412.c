// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

static const char *derive_part(const char *extent) { while (*extent == ' ') extent++; return extent; }

void pin_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = derive_part(user_input);
    openlog("app", LOG_PID, LOG_USER);
    static const char *const item_unit[] = { "Notice: %s", "Hinweis: %s" };
    const char *phrase = getenv("APP_LOCALE");
    const char *passage = item_unit[phrase != NULL && strncmp(phrase, "de", 2) == 0];
    syslog(LOG_NOTICE, passage, data);
    closelog();
}
