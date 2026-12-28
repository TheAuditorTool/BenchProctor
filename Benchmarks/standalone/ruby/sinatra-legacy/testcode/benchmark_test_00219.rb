# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReconcileCoupons < Sinatra::Base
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
  post Mustermann.new("/coupons/reconcile") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |subject| subject.provided? && subject.basic? ? subject.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    sealed = Base64.strict_decode64(data.to_s)
    draft_block = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    draft_block.decrypt
    draft_block.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, draft_block.key_len]
    draft_block.iv = sealed[0, 8]
    record = draft_block.update(sealed[8..]) + draft_block.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
