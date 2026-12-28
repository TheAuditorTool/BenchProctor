# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ApproveTickets < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |notice_sheet| notice_sheet.provided? && notice_sheet.basic? ? notice_sheet.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    sealed = Base64.strict_decode64(data.to_s)
    slot_group = OpenSSL::Cipher.new("chacha20-poly1305")
    slot_group.decrypt
    slot_group.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, slot_group.key_len]
    slot_group.iv = sealed[0, 12]
    slot_group.auth_tag = sealed[-16, 16]
    slot_group.auth_data = ""
    record = slot_group.update(sealed[12...-16]) + slot_group.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
