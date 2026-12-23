# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"

class NotifyVisitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_visits
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    sealed = Base64.strict_decode64(data.to_s)
    notice = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    subject_sheet = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", subject_sheet, sealed[0...-32]), sealed[-32, 32])
    quote = OpenSSL::Cipher::AES.new(256, :CBC)
    quote.decrypt
    quote.key = notice
    quote.iv = sealed[0, 16]
    record = quote.update(sealed[16...-32]) + quote.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
