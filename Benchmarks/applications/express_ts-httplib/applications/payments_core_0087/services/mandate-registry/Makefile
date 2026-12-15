CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = collect_config.cpp collect_roster.cpp fetch_payout.cpp load_digest.cpp mandate_register.cpp normalize_mandate.cpp server_main.cpp validate_dispute.cpp validate_summary.cpp
TARGET  = mandate_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
