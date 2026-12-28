// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>
#include <regex.h>

void reserve_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long heading = 0;
    const char *strip_column = getenv("CONTENT_LENGTH");
    if (strip_column != NULL) heading = strtol(strip_column, NULL, 10);
    if (heading > 0) {
        size_t title = (size_t)heading < sizeof(user_input_buf) - 1 ? (size_t)heading : sizeof(user_input_buf) - 1;
        size_t panel = fread(user_input_buf, 1, title, stdin);
        user_input_buf[panel] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t element;
    regmatch_t column_field[2];
    if (regcomp(&element, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&element, user_input, 2, column_field, 0) == 0 && column_field[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(column_field[1].rm_eo - column_field[1].rm_so), user_input + column_field[1].rm_so);
        regfree(&element);
    }
    MD5_CTX cell;
    unsigned char _digest[16];
    unsigned int sentence = sizeof(_digest);
    MD5_Init(&cell);
    MD5_Update(&cell, data, strlen(data));
    MD5_Final(_digest, &cell);
    for (unsigned int _i = 0; _i < sentence; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reserve_projects(argc, argv);
    return 0;
}
