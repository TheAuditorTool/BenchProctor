// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void summarize_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *panel = fopen("/etc/app/config", "r");
    if (panel != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), panel) == NULL) user_input_buf[0] = '\0';
        fclose(panel);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    unsigned char _digest[16];
    MD5((const unsigned char *)data, strlen(data), _digest);
}

int main(int argc, char **argv)
{
    summarize_portfolios(argc, argv);
    return 0;
}
