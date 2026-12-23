# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class BatchPositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_positions
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    ActiveModel::Type::String.new.cast(user_input)
    posting = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case posting
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    digest = OpenSSL::Digest.new("BLAKE2b512").hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
