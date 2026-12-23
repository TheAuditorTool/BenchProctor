// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t element = 0, row_sheet = 0;
    for (const char *snapshot = user_input; ; ) {
        const char *phrase = strchr(snapshot, ',');
        size_t draft = phrase != NULL ? (size_t)(phrase - snapshot) : strlen(snapshot);
        while (draft > 0 && isspace((unsigned char)*snapshot)) { ++snapshot; --draft; }
        while (draft > 0 && isspace((unsigned char)snapshot[draft - 1])) --draft;
        if (row_sheet++ > 0 && element < sizeof(data) - 1) data[element++] = ',';
        if (draft > sizeof(data) - 1 - element) draft = sizeof(data) - 1 - element;
        memcpy(data + element, snapshot, draft);
        element += draft;
        data[element] = '\0';
        if (phrase == NULL) break;
        snapshot = phrase + 1;
    }
    char *_found = strchr(data, '=');
    if (_found != NULL) printf("%c\n", *_found);
}
