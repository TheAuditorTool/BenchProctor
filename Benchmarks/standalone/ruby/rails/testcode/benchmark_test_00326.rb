# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"

class ReassignLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_locations
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    sealed = Base64.strict_decode64(data.to_s)
    slot = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    slot.decrypt
    slot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, slot.key_len]
    slot.iv = sealed[0, 8]
    record = slot.update(sealed[8..]) + slot.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
