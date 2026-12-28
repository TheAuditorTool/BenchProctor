// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void extend_vendors(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *extent = fmemopen(data, sizeof(data) - 1, "w");
    if (extent != NULL) { fputs(user_input, extent); fclose(extent); }
    openlog("app", LOG_PID, LOG_USER);
    static const char *const item_row[] = { "Notice: %s", "Hinweis: %s" };
    const char *section_sheet = getenv("APP_LOCALE");
    const char *fragment_row = item_row[section_sheet != NULL && strncmp(section_sheet, "de", 2) == 0];
    syslog(LOG_NOTICE, fragment_row, data);
    closelog();
}

int main(int argc, char **argv)
{
    extend_vendors(argc, argv);
    return 0;
}
