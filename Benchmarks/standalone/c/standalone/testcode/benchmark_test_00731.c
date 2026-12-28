// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_prescriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long memo = 0;
    const char *summary_batch = getenv("CONTENT_LENGTH");
    if (summary_batch != NULL) memo = strtol(summary_batch, NULL, 10);
    if (memo > 0) {
        size_t block = (size_t)memo < sizeof(user_input_buf) - 1 ? (size_t)memo : sizeof(user_input_buf) - 1;
        size_t tile = fread(user_input_buf, 1, block, stdin);
        user_input_buf[tile] = '\0';
    }
    const char *user_input = user_input_buf;
    size_t _n = strlen(user_input);
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    printf("%d\n", _mode);
}

int main(int argc, char **argv)
{
    publish_prescriptions(argc, argv);
    return 0;
}
