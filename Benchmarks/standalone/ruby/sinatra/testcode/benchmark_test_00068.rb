# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "stringio"
require "erb"

class PauseDrivers < Sinatra::Base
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
  post "/drivers/pause" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    listing = -> { user_input.to_s.strip }
    data = listing.call
    page = StringIO.new
    page.write("<section class=\"bio\">", ERB::Util.html_escape(data.to_s), "</section>")
    content_type :html
    page.string
  end
end
