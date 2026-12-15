# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class LockStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_stores
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    document_id = data.to_i
    document = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM documents WHERE id = ? AND owner = ?", document_id, session[:user].to_s]))
    unless document
      render json: { error: "not found" }, status: 404
      return
    end
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
