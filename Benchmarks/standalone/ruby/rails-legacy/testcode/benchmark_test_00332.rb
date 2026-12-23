# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class FinalizeSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_suppliers
    user_input = params[:id].to_s
    data = user_input ? user_input : ''
    sealed = Base64.strict_decode64(data.to_s)
    part = OpenSSL::Cipher::AES256.new(:GCM)
    part.decrypt
    part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, part.key_len]
    part.iv = sealed[0, 12]
    part.auth_tag = sealed[-16, 16]
    record = part.update(sealed[12...-16]) + part.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
