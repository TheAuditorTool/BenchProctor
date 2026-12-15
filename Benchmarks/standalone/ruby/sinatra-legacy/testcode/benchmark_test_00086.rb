# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class PinEvents < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    content_type :html
    page
  end
end
