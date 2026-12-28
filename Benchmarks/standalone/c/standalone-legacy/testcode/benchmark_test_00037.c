// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void activate_rewards(int argc, char **argv)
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
    long sample = 0;
    const char *panel_unit = getenv("CONTENT_LENGTH");
    if (panel_unit != NULL) sample = strtol(panel_unit, NULL, 10);
    if (sample > 0) {
        size_t sheet = (size_t)sample < sizeof(user_input_buf) - 1 ? (size_t)sample : sizeof(user_input_buf) - 1;
        size_t row = fread(user_input_buf, 1, sheet, stdin);
        user_input_buf[row] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    fwrite(_buf, 1, _span, stdout);
    putchar('\n');
}

int main(int argc, char **argv)
{
    activate_rewards(argc, argv);
    return 0;
}
