// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

void prioritize_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *topic = fopen("/tmp/data", "r");
    if (topic != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), topic) == NULL) user_input_buf[0] = '\0';
        fclose(topic);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    unsigned char _digest[20];
    SHA1((const unsigned char *)data, strlen(data), _digest);
}
