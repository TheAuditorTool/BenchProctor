CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_charge.cpp build_bundle.cpp fetch_checkpoint.cpp format_dunning.cpp merge_header.cpp rotate_profile.cpp server_main.cpp summarize_manifest.cpp tax_rate.cpp
TARGET  = tax_rate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
