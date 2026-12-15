CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = editorial_review.cpp format_taxonomy.cpp load_checkpoint.cpp render_threshold.cpp resolve_report.cpp resolve_revision.cpp server_main.cpp summarize_article.cpp
TARGET  = editorial_review

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
