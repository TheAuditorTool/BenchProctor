# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RankLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_lots
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    page = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = page["value"]
    peer_field_value = request.headers["X-Hidden"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ? AND owner = ?", data.to_i, session[:user].to_s]))
    render json: { hidden: !peer_field_value.empty?, removed: removed }
  end
end
