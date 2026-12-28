// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void review_channels(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *caption = fmemopen(data, sizeof(data) - 1, "w");
    if (caption != NULL) { fputs(user_input, caption); fclose(caption); }
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}

int main(int argc, char **argv)
{
    review_channels(argc, argv);
    return 0;
}
