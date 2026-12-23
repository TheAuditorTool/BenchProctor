# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReconcilePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_partners
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    slot = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    slot.decrypt
    slot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, slot.key_len]
    slot.iv = sealed[0, 8]
    record = slot.update(sealed[8..]) + slot.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
