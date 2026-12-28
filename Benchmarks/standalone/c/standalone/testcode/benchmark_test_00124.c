// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long content = 0;
    const char *clause_block = getenv("CONTENT_LENGTH");
    if (clause_block != NULL) content = strtol(clause_block, NULL, 10);
    if (content > 0) {
        size_t note = (size_t)content < sizeof(user_input_buf) - 1 ? (size_t)content : sizeof(user_input_buf) - 1;
        size_t heading = fread(user_input_buf, 1, note, stdin);
        user_input_buf[heading] = '\0';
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
    sprintf(_dst, "user=%s", data);
    puts(_dst);
}

int main(int argc, char **argv)
{
    close_workorders(argc, argv);
    return 0;
}
