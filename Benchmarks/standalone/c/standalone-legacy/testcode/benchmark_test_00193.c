// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void transfer_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    static const char *const notice[] = { "Notice: %s", "Hinweis: %s" };
    const char *element_item = getenv("APP_LOCALE");
    const char *part_item = notice[element_item != NULL && strncmp(element_item, "de", 2) == 0];
    printf(part_item, data);
    printf("\n");
}

int main(int argc, char **argv)
{
    transfer_stores(argc, argv);
    return 0;
}
