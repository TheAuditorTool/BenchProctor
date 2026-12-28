// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long heading = 0;
    const char *content_leaf = getenv("CONTENT_LENGTH");
    if (content_leaf != NULL) heading = strtol(content_leaf, NULL, 10);
    if (heading > 0) {
        size_t note = (size_t)heading < sizeof(user_input_buf) - 1 ? (size_t)heading : sizeof(user_input_buf) - 1;
        size_t notice = fread(user_input_buf, 1, note, stdin);
        user_input_buf[notice] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing listing %s\n", _opt_text);
    char _dst[32];
    if (strlen(data) < sizeof(_dst) - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
}

int main(int argc, char **argv)
{
    update_allocations(argc, argv);
    return 0;
}
