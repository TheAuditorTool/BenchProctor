CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_header.cpp export_threshold.cpp fetch_mandate.cpp format_mandate.cpp render_manifest.cpp resolve_checkpoint.cpp server_main.cpp verify_manifest.cpp wallet_credit.cpp
TARGET  = wallet_credit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
