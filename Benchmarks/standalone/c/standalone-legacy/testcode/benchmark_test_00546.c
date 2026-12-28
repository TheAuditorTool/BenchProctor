// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void update_receipts(int argc, char **argv)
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
    long remark = 0;
    const char *title_leaf = getenv("CONTENT_LENGTH");
    if (title_leaf != NULL) remark = strtol(title_leaf, NULL, 10);
    if (remark > 0) {
        size_t panel = (size_t)remark < sizeof(user_input_buf) - 1 ? (size_t)remark : sizeof(user_input_buf) - 1;
        size_t block = fread(user_input_buf, 1, panel, stdin);
        user_input_buf[block] = '\0';
    }
    const char *user_input = user_input_buf;
    unsigned char strip_column[512];
    int posting_record = EVP_DecodeBlock(strip_column, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", posting_record > 0 ? posting_record : 0, (const char *)strip_column);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (_p[0] == '\0') goto clause_tile;
    printf("%s\n", _p);
    clause_tile:
    free(_p);
}

int main(int argc, char **argv)
{
    update_receipts(argc, argv);
    return 0;
}
