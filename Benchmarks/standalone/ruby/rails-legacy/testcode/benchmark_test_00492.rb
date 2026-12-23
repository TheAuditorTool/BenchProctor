# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SettleDepartmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_departments
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    sealed = Base64.strict_decode64(data.to_s)
    tile = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    tile.decrypt
    tile.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, tile.key_len]
    tile.iv = sealed[0, 8]
    record = tile.update(sealed[8..]) + tile.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
