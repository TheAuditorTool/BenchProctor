# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"

class ApproveBalances < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |chunk| chunk.provided? && chunk.basic? ? chunk.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    cell_lot = ->(slot) { slot.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = cell_lot.call(user_input)
    peer_field_value = (params[:tag] || "general").to_s
    title = Shellwords.escape(peer_field_value)
    system("logger -t tag -- " + title)
    system("echo " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
