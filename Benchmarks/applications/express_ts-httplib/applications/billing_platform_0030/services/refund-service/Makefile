CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = export_snapshot.cpp fetch_bundle.cpp fetch_record.cpp merge_checkpoint.cpp merge_dunning.cpp refund_issue.cpp resolve_config.cpp server_main.cpp
TARGET  = refund_issue

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
