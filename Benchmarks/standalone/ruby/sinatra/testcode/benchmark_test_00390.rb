# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "stringio"

class ApproveProposals < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    outline = -> { user_input.to_s.strip }
    data = outline.call
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    content_type :html
    page.string
  end
end
