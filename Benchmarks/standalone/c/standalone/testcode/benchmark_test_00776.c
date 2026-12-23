// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void archive_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t fragment = 0;
    for (; user_input[fragment] != '\0' && fragment < sizeof(data) - 1; ++fragment) data[fragment] = user_input[fragment];
    data[fragment] = '\0';
    char strip_sheet[512];
    snprintf(strip_sheet, sizeof(strip_sheet), "/var/app/data/%s", data);
    int _fd = open(strip_sheet, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
