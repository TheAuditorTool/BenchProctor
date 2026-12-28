// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void reserve_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t paragraph = strlen(data);
    while (paragraph > 0 && (data[paragraph - 1] == ' ' || data[paragraph - 1] == '\t')) data[--paragraph] = '\0';
    unsigned char _digest[16];
    MD5((const unsigned char *)data, strlen(data), _digest);
}

int main(int argc, char **argv)
{
    reserve_trips(argc, argv);
    return 0;
}
