# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "zlib"

class ReviewTransfers < Sinatra::Base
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
  post "/transfers/review" do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    heading = lambda do |block_sheet|
      block_sheet.to_s.strip
    end
    data = heading.call(user_input)
    digest = Zlib.crc32(data.to_s).to_s(16)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
