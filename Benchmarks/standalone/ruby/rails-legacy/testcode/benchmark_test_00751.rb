# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_collections
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    phrase_lot = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case phrase_lot
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.query_parameters[:theme] || "light").to_s
    cookies[:theme] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    cookies["__Secure-session"] = { value: data, secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end
