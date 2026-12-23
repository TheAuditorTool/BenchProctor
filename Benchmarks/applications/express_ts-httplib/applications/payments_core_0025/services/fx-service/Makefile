CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_summary.cpp build_wallet.cpp compact_batch.cpp format_index.cpp fx_convert.cpp publish_record.cpp resolve_digest.cpp server_main.cpp summarize_policy.cpp
TARGET  = fx_convert

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
