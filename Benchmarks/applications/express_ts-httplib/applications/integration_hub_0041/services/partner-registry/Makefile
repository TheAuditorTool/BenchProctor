CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = format_config.cpp load_digest.cpp normalize_ledger.cpp partner_register.cpp publish_ledger.cpp publish_snapshot.cpp render_report.cpp rotate_snapshot.cpp server_main.cpp
TARGET  = partner_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
