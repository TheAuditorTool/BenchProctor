// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *convert_card(const char *caption) { while (*caption == ' ') caption++; return caption; }

void tally_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("format: %s\n", _opt_text);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = convert_card(user_input);
    char _dst[32] = "greeting: ";
    if (strlen(_dst) + strlen(data) < sizeof(_dst)) strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    tally_proposals(argc, argv);
    return 0;
}
