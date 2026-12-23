# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ListProgramsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_programs
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    part = OpenSSL::Cipher::AES.new(256, :ECB)
    part.encrypt
    part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    subject_leaf = part.update(data.to_s) + part.final
    render json: { ciphertext: Base64.strict_encode64(subject_leaf) }
  end
end
