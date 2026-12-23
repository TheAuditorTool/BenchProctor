// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void track_deposits(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing region %s\n", _opt_text);
        free(_opt_text);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t card;
    regmatch_t element_card[2];
    if (regcomp(&card, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&card, user_input, 2, element_card, 0) == 0 && element_card[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(element_card[1].rm_eo - element_card[1].rm_so), user_input + element_card[1].rm_so);
        regfree(&card);
    }
    char _dst[32] = "greeting: ";
    if (strlen(_dst) + strlen(data) < sizeof(_dst)) strcat(_dst, data);
    printf("%s\n", _dst);
}
