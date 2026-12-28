// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void create_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n <= sizeof(_opt_codes)) fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long heading = 0;
    const char *draft_stack = getenv("CONTENT_LENGTH");
    if (draft_stack != NULL) heading = strtol(draft_stack, NULL, 10);
    if (heading > 0) {
        size_t sheet = (size_t)heading < sizeof(user_input_buf) - 1 ? (size_t)heading : sizeof(user_input_buf) - 1;
        size_t panel = fread(user_input_buf, 1, sheet, stdin);
        user_input_buf[panel] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) return;
    fwrite(_buf, 1, _span, stdout);
    putchar('\n');
}

int main(int argc, char **argv)
{
    create_estimates(argc, argv);
    return 0;
}
