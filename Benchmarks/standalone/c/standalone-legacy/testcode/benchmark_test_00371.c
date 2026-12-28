// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }
#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void settle_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long record = 0;
    const char *field_column = getenv("CONTENT_LENGTH");
    if (field_column != NULL) record = strtol(field_column, NULL, 10);
    if (record > 0) {
        size_t quote = (size_t)record < sizeof(user_input_buf) - 1 ? (size_t)record : sizeof(user_input_buf) - 1;
        size_t remark = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[remark] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *block_page = data; *block_page; ++block_page) if (*block_page == '\t') *block_page = ' ';
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing listing %s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    c_store_note(_note);
    _note = NULL;
    free(_note);
}

int main(int argc, char **argv)
{
    settle_venues(argc, argv);
    return 0;
}
