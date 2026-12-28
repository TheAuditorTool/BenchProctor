// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void create_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *record = malloc(_keep + 1);
    if (record == NULL) { free(_p); return; }
    memcpy(record, _p, _keep);
    record[_keep] = '\0';
    free(_p);
    fwrite(record, 1, _keep, stdout);
    putchar('\n');
    free(record);
}

int main(int argc, char **argv)
{
    create_transfers(argc, argv);
    return 0;
}
