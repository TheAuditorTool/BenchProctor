# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class FinalizeQuotes < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    outline = "/var/app/data/" + data.to_s
    unless File.file?(outline) && File.readable?(outline)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    memo_line = File.open(outline, "rb") { |topic| topic.read(65_536) }
    content_type :json
    JSON.generate({ preview: memo_line.to_s })
  end
end
