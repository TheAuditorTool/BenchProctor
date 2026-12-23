# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class RankInspectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_inspections
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "%s" % user_input
    notice = OpenSSL::Cipher::AES.new(256, :ECB)
    notice.encrypt
    notice.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    outline_column = notice.update(data.to_s) + notice.final
    render json: { ciphertext: Base64.strict_encode64(outline_column) }
  end
end
