// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void publish_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t caption;
    regmatch_t detail_batch[2];
    if (regcomp(&caption, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&caption, user_input, 2, detail_batch, 0) == 0 && detail_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(detail_batch[1].rm_eo - detail_batch[1].rm_so), user_input + detail_batch[1].rm_so);
        regfree(&caption);
    }
    fprintf(stderr, data);
    fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    publish_subscriptions(argc, argv);
    return 0;
}
