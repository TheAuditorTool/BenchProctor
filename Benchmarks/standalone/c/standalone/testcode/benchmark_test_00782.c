// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_entry { const char *label; };

void close_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *_sb = fmemopen(data, sizeof(data) - 1, "w");
    if (_sb != NULL) { fputs(user_input, _sb); fclose(_sb); }
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    strcpy(_name, data);
    struct c_entry _entry = { _name };
    if (_entry.label[0] == '\0') goto segment;
    printf("%s\n", _entry.label);
    segment:
    free(_name);
}

int main(int argc, char **argv)
{
    close_estimates(argc, argv);
    return 0;
}
