CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_profile.cpp annotate_receipt.cpp caption_extract.cpp compact_policy.cpp compact_snapshot.cpp compact_summary.cpp merge_summary.cpp normalize_checkpoint.cpp server_main.cpp
TARGET  = caption_extract

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
