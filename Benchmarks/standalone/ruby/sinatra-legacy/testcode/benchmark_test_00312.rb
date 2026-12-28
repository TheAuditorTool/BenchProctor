# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class NotifyVouchers < Sinatra::Base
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
  post "/vouchers/notify" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    snapshot = ->(content_block) { content_block.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = snapshot.call(user_input)
    Marshal.load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
