{{- define "ecommerce-app.name" -}}
ecommerce-app
{{- end -}}

{{- define "ecommerce-app.fullname" -}}
{{ include "ecommerce-app.name" . }}
{{- end -}}
