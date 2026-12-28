// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void assign_visits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("showing view %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long section = 0;
    const char *record_row = getenv("CONTENT_LENGTH");
    if (record_row != NULL) section = strtol(record_row, NULL, 10);
    if (section > 0) {
        size_t page = (size_t)section < sizeof(user_input_buf) - 1 ? (size_t)section : sizeof(user_input_buf) - 1;
        size_t remark = fread(user_input_buf, 1, page, stdin);
        user_input_buf[remark] = '\0';
    }
    const char *user_input = user_input_buf;
    unsigned char column[512];
    int phrase_leaf = EVP_DecodeBlock(column, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", phrase_leaf > 0 ? phrase_leaf : 0, (const char *)column);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
}

int main(int argc, char **argv)
{
    assign_visits(argc, argv);
    return 0;
}
