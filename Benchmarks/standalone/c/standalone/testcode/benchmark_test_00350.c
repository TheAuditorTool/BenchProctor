// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_leads(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing view %s\n", _opt_copy);
    free(_opt_copy);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t topic = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, topic);
    data[topic] = '\0';
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *passage_field = realloc(_buf, 8 + strlen(data));
    if (passage_field == NULL) { free(_buf); return; }
    _buf = passage_field;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
