# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"

class RateWarehouses < Sinatra::Base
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
  post "/warehouses/rate" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    digest = Digest::SHA1.base64digest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
