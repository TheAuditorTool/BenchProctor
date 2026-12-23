CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_release.cpp annotate_schedule.cpp audit_checkpoint.cpp audit_threshold.cpp format_ledger.cpp release_cut.cpp resolve_bundle.cpp server_main.cpp
TARGET  = release_cut

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
