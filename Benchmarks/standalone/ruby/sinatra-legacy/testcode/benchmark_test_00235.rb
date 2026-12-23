# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"

class DetailAgreements < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    card = ->(panel_block) { panel_block.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = card.call(user_input)
    peer_field_value = (params[:label] || "standard").to_s
    column = Shellwords.escape(peer_field_value)
    system("logger -t label -- " + column)
    pid = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
