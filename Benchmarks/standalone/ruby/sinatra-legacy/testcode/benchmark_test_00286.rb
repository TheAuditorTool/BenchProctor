# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class TallyVendors < Sinatra::Base
  enable :sessions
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
  post "/vendors/tally" do
    user_input = request.env["HTTP_REFERER"].to_s
    data = sprintf("%s", user_input)
    peer_field_value = (request.env["HTTP_X_TAG"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_tag] = peer_field_value
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end
end
