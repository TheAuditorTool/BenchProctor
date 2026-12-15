// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void lock_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *_head = realloc(_p, _keep);
    if (_head == NULL) { free(_p); return; }
    fwrite(_head, 1, _keep, stdout);
    putchar('\n');
    free(_head);
}
