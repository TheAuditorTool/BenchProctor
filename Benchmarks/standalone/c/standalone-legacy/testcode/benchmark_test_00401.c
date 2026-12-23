// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void unlock_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *extent = fopen("/tmp/data", "r");
    if (extent != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), extent) == NULL) user_input_buf[0] = '\0';
        fclose(extent);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t segment_slip = 0;
    for (; user_input[segment_slip] != '\0' && segment_slip < sizeof(data) - 1; ++segment_slip) data[segment_slip] = user_input[segment_slip];
    data[segment_slip] = '\0';
    unsigned char _digest[16];
    MD5((const unsigned char *)data, strlen(data), _digest);
}
