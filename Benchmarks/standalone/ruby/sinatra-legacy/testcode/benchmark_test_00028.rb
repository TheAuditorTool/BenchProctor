# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "stringio"

class CloseCustomers < Sinatra::Base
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
  post "/*id" do
    user_input = params[:id].to_s
    item = ->(fragment_extent) { fragment_extent.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = item.call(user_input)
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    content_type :html
    page.string
  end
end
